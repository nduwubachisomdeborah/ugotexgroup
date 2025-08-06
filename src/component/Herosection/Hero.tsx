import Slider from "react-slick";

const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 500,
  };

  return (
    <div className="w-full">
      <Slider {...settings}>
        <div>
          <img src="/images/img1.jpg" alt="Slide 1" className="w-full h-auto" />
        </div>
        <div>
          <img src="/images/img2.jpg" alt="Slide 2" className="w-full h-auto" />
        </div>
        <div>
          <img src="/images/img3.jpg" alt="Slide 3" className="w-full h-auto" />
        </div>
      </Slider>
    </div>
  );
};

export default Hero;
