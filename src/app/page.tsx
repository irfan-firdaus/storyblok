import Image from 'next/image'

const Home = () => {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                padding: '3rem',
                justifyContent: 'center',
            }}
        >
            <Image
                src="/kingspan-logo.svg"
                alt="Kingspan"
                width={192}
                height={92}
            />
        </div>
    )
}

export default Home
