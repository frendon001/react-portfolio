'use client';

import React, { Component } from 'react';

import Header from '../Header';
import Menu from '../Menu';
import ProjectDetails from '../ProjectDetails';
import Footer from '../Footer';

class ProjectPage extends Component {
  componentDidMount () {
    const script = document.createElement("script");
    script.src = "/assets/js/projectDetails.js";
    script.async = true;
    document.body.appendChild(script);
    window.scrollTo(0, 0);
  }
  render() {
    return (
      <div id="app-wrapper" className="page-wrapper">
        <Header/>
        <Menu/>
        <ProjectDetails projectId={this.props.projectId}/>
        <Footer/>
      </div>
    );
  }
}

export default ProjectPage;