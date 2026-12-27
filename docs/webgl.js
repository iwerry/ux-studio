function renderCube(canvas, angle) {
  const gl = canvas.getContext("webgl");
  if (!gl) {
    const message = document.createElement("p");
    message.textContent = "◇ " + t(
      "WebGL indisponível. Vista estática do cubo.|WebGL unavailable. Static cube view.|WebGL no disponible. Vista estática del cubo.",
    );
    canvas.replaceWith(message);
    return () => {};
  }
  const resources = [];
  function shader(type, source) {
    const item = gl.createShader(type);
    gl.shaderSource(item, source);
    gl.compileShader(item);
    if (!gl.getShaderParameter(item, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(item));
    resources.push(() => gl.deleteShader(item));
    return item;
  }
  const program = gl.createProgram();
  gl.attachShader(
    program,
    shader(
      gl.VERTEX_SHADER,
      `
    attribute vec3 position;
    attribute vec3 color;
    uniform float angle;
    uniform float aspect;
    varying vec3 shade;
    void main() {
      float c = cos(angle), s = sin(angle);
      vec3 p = vec3(c * position.x + s * position.z, position.y, -s * position.x + c * position.z);
      p.yz = mat2(.92, .39, -.39, .92) * p.yz;
      float depth = 3.5 - p.z;
      gl_Position = vec4(p.x * 1.6 / aspect, p.y * 1.6, 1.1 * depth - 2.2, depth);
      shade = color;
    }`,
    ),
  );
  gl.attachShader(
    program,
    shader(
      gl.FRAGMENT_SHADER,
      `
    precision mediump float;
    varying vec3 shade;
    void main() { gl_FragColor = vec4(shade, 1.0); }`,
    ),
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(program));
  resources.push(() => gl.deleteProgram(program));
  const corners = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ];
  const faces = [
    [0, 1, 2, 3],
    [5, 4, 7, 6],
    [4, 0, 3, 7],
    [1, 5, 6, 2],
    [3, 2, 6, 7],
    [4, 5, 1, 0],
  ];
  const colors = [
    [0.8, 0.98, 0.45],
    [0.95, 0.5, 0.3],
    [0.3, 0.7, 0.7],
    [0.7, 0.85, 0.95],
    [0.95, 0.9, 0.65],
    [0.4, 0.5, 0.6],
  ];
  const values = [];
  faces.forEach((face, i) =>
    [0, 1, 2, 0, 2, 3].forEach((n) =>
      values.push(...corners[face[n]], ...colors[i]),
    ),
  );
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.STATIC_DRAW);
  resources.push(() => gl.deleteBuffer(buffer));
  gl.useProgram(program);
  for (const [name, offset] of [
    ["position", 0],
    ["color", 12],
  ]) {
    const attribute = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 24, offset);
  }
  function drawCube() {
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.06, 0.17, 0.18, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.uniform1f(gl.getUniformLocation(program, "angle"), angle + 0.4);
    gl.uniform1f(
      gl.getUniformLocation(program, "aspect"),
      canvas.width / canvas.height,
    );
    gl.drawArrays(gl.TRIANGLES, 0, 36);
  }
  const observer = new ResizeObserver(drawCube);
  observer.observe(canvas);
  drawCube();
  return () => {
    observer.disconnect();
    resources.reverse().forEach((dispose) => dispose());
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
