import aboutImg from '../images/about.jpeg';
import Title from './Title';

const About = () => {
  return (
    <section className='section' id='about'>
      <Title title='about' subTitle='us' />

      <div className='section-center about-center'>
        <div className='about-img'>
          <img src={aboutImg} className='about-photo' alt='awesome beach' />
        </div>
        <article className='about-info'>
          <h3>explore the difference</h3>
          <p>
           Exploring the difference between concepts involves identifying how they are unlike in nature, purpose, or application.
          </p>
          <p>
            Key distinctions, such as in the Reddit community and Quora discussions, distinguish exploring (active learning, wandering) from discovering (unexpectedly finding) or searching (targeted seeking). Other distinctions include experimental (hypothesized) vs exploratory (observational) methods, or driving (active) vs riding (passive) experiences
          </p>
          <a href='#about' className='btn'>
            read more
          </a>
        </article>
      </div>
    </section>
  );
};
export default About;
