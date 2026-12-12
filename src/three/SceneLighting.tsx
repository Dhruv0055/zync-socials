export function SceneLighting({ isMobile }: { isMobile: boolean }) {
  return (
    <>
      <ambientLight intensity={1.18} color="#FFFFFF" />
      <directionalLight position={[3, 6, 8]} intensity={0.92} color="#FFFFFF" />
      {!isMobile && (
        <directionalLight position={[-4, -2, 5]} intensity={0.35} color="#F3F5FF" />
      )}
    </>
  )
}
