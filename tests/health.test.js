describe('Health Check Endpoint', () => {
  it('should return 200 status with valid JSON response', async () => {
    const response = await fetch('http://localhost:3000/health');
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('status');
    expect(data.status).toBe('ok');
  });

  it('should return JSON with expected shape', async () => {
    const response = await fetch('http://localhost:3000/health');
    const data = await response.json();
    
    expect(typeof data).toBe('object');
    expect(data).not.toBeNull();
    expect(Object.keys(data).length).toBeGreaterThan(0);
  });
});
