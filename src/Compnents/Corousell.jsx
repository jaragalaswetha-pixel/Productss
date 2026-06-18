import Carousel from 'react-bootstrap/Carousel';

function CustomCorousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img style={{height:'50vh' ,width:'100vw'}} src='https://images.pexels.com/photos/23858598/pexels-photo-23858598.jpeg' text="First slide" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img style={{height:'50vh' ,width:'100vw'}} src='https://images.pexels.com/photos/25078485/pexels-photo-25078485.jpeg' text="Second slide" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img style={{height:'50vh' ,width:'100vw'}} src='https://images.pexels.com/photos/24769833/pexels-photo-24769833.jpeg' text="Third slide" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CustomCorousel;