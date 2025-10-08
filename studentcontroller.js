const student = require('./studentmodel');

exports.store = async (req, res) => {
    student.create(req.body)
        .then(newstudent => {
            res.status(201).send({ message: 'student details', data: newstudent });
        })
        .catch(err => {
            res.status(500).send({ message: 'Error creating student', error: err });
        });
}

exports.index=async(req,res)=>{
    student.findAll()
    .then(student=>{
        res.send({message:'student details',data:students});
    })
    .catch(err=>{
        res.send({message:'Error retrieving student',error:err});
    }); 
}

exports.show=async(req,res)=>{
    const id=req.params.id;
    student.findByPk(id)
    .then(student=>{
        if(student){
            res.send({message:'student details',data:student});
        }   
        else{
            res.send({message:'student not found'});
        }
    })
    .catch(err=>{
        res.send({message:'Error finding student',error:err});
    });
}

exports.update=async(req,res)=>{
    const id=req.params.id;
    student.update(req.body,{where:{id:id}})
    .then(()=>{
        res.send({message:'student updated successfully'});
    })
    .catch(err=>{
        res.send({message:'Error updating student',error:err});
    });
}

exports.destroy=async(req,res)=>{
    const id=req.params.id;
    student.destroy({where:{id:id}})
    .then(()=>{
        res.send({message:'student deleted successfully'});
    })
    .catch(err=>{
        res.send({message:'Error deleting student',error:err});
    });
}

