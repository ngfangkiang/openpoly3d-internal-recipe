// Asset: underwater_clownfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Description: Stylized vinyl-chibi clownfish with dynamic fin movement and signature stripes.

export const meta = {
    id: 'underwater_clownfish',
    name: 'Coral Reef Clownfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature'],
    sceneTags: ['aquatic', 'clownfish', 'reef', 'fish', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_orange', options: ['classic_orange', 'clover_black', 'neon_anemone'] },
        stripeStyle: { type: 'select', group: 'style', default: 'triple', options: ['triple', 'double', 'single'] },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        finScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.10 },
        glowEyes: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Reef Clownfish', values: { colorway: 'classic_orange', stripeStyle: 'triple', bodyPlumpness: 1.0, finScale: 1.0, glowEyes: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Fry', values: { colorway: 'classic_orange', stripeStyle: 'double', bodyPlumpness: 0.85, finScale: 0.80, glowEyes: false, scale: 0.80 } },
        grand_max: { label: 'Nemo Titan', values: { colorway: 'clover_black', stripeStyle: 'triple', bodyPlumpness: 1.20, finScale: 1.20, glowEyes: false, scale: 1.20 } },
        night_or_state: { label: 'Biolum Anemone', values: { colorway: 'neon_anemone', stripeStyle: 'triple', bodyPlumpness: 1.0, finScale: 1.10, glowEyes: true, scale: 1.0 } },
        alt_silhouette: { label: 'Midnight Archer', values: { colorway: 'clover_black', stripeStyle: 'single', bodyPlumpness: 0.95, finScale: 1.0, glowEyes: true, scale: 1.0 } }
    },
    relatedAssets: ['underwater_anemone_reef', 'underwater_yellow_tang', 'underwater_bubble_vfx', 'underwater_sub_diorama'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_orange', 'clover_black', 'neon_anemone'], 'classic_orange');
    const stripeStyle = pick(options.stripeStyle, ['triple', 'double', 'single'], 'triple');
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.25, 1.0);
    const finScale = clamp(options.finScale, 0.80, 1.20, 1.0);
    const glowEyes = Boolean(options.glowEyes);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, stripeStyle, bodyPlumpness, finScale, glowEyes, scale: S });

    // 60-30-10 Color Palette
    const PALETTES = {
        classic_orange: { primary: '#FF6B00', secondary: '#FFFFFF', trim: '#111111', eye: '#FFD200', glow: '#FFCC00' },
        clover_black:   { primary: '#222222', secondary: '#FFFFFF', trim: '#FF8A00', eye: '#FF8A00', glow: '#FF9E2C' },
        neon_anemone:   { primary: '#FF007F', secondary: '#E6E6FA', trim: '#4B0082', eye: '#00FFFF', glow: '#00FFFF' }
    };
    const pal = PALETTES[colorway];

    const L = strictLayout({
        S,
        len: 0.65 * S,
        halfL: 0.325 * S,
        chestRx: 0.16 * S * bodyPlumpness,
        chestRy: 0.22 * S * bodyPlumpness,
        headLen: 0.22 * S,
        finSpan: 0.18 * S * finScale,
        tailLen: 0.32 * S
    });

    // PBR Materials using the 5-tier spread standard
    const matBody = makeMat('mat_fish_body', 'organic_skin', { color: pal.primary, roughness: 0.38, metalness: 0.05, microKind: 'scales' });
    const matStripe = makeMat('mat_fish_stripe', 'cloth_accent', { color: pal.secondary, roughness: 0.45, metalness: 0.02 });
    const matTrim = makeMat('mat_fish_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.04 });
    const matFin = makeMat('mat_fish_fin', 'secondary_trim', { color: pal.primary, roughness: 0.32, metalness: 0.05 });
    
    const eyeGlowHex = glowEyes ? pal.glow : pal.eye;
    const matEyeGlow = makeMat('mat_fish_eye_glow', 'emissive_core', {
        color: eyeGlowHex, roughness: 0.15, metalness: 0.12,
        emissive: eyeGlowHex, emissiveIntensity: glowEyes ? 1.80 : 0.0,
        dayEmissive: eyeGlowHex, dayEmissiveIntensity: glowEyes ? 0.80 : 0.0,
        nightEmissive: eyeGlowHex, nightEmissiveIntensity: glowEyes ? 1.80 : 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_orange;
        const eGlow = applied.glowEyes ? p.glow : p.eye;
        const intensity = applied.glowEyes ? 1.80 : 0.0;
        
        if (matByName.mat_fish_body) matByName.mat_fish_body.color.set(p.primary);
        if (matByName.mat_fish_stripe) matByName.mat_fish_stripe.color.set(p.secondary);
        if (matByName.mat_fish_trim) matByName.mat_fish_trim.color.set(p.trim);
        if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.primary);
        if (matByName.mat_fish_eye_glow) {
            matByName.mat_fish_eye_glow.color.set(eGlow);
            setDayEmissive(matByName.mat_fish_eye_glow, eGlow, intensity * 0.45);
            setNightEmissive(matByName.mat_fish_eye_glow, eGlow, intensity);
        }
    });

    // 1. Primary Mass (Torso Setup)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-20, 20] }
    }));

    // Chubby, rounded vinyl fish torso spec
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.85, 0.50, 0.02 * S, {
        dorsalRidge: 0.05 * S,
        sternalKeel: 0.06 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('clownfish_torso', torsoSpec.makeTorsoGeo(), matBody)));

    // 2. Secondary Details (Classic Stripe Belts/Wrappings conformed around torso)
    const stripeZPositions = [];
    if (stripeStyle === 'triple') {
        stripeZPositions.push(L.halfL * 0.65, L.halfL * 0.05, -L.halfL * 0.55);
    } else if (stripeStyle === 'double') {
        stripeZPositions.push(L.halfL * 0.50, -L.halfL * 0.25);
    } else {
        stripeZPositions.push(L.halfL * 0.10);
    }

    stripeZPositions.forEach((zPos, index) => {
        const sSlice = torsoSpec.evalAtZ(zPos);
        const stripeWidth = 0.06 * S;
        
        // Secondary Base Stripe (White)
        const stripeGeo = makeRoundedBox(sSlice.rx * 2.06, sSlice.ry * 2.06, stripeWidth, 0.01 * S, { segments: 4, smoothness: 2.2 });
        const stripeMesh = makeMesh(`clownfish_stripe_${index}`, stripeGeo, matStripe);
        stripeMesh.position.set(0, sSlice.cy, zPos);
        bodyPivot.add(stripeMesh);

        // Tertiary Dark Outer Borders to prevent raw borders
        const borderGeo = makeRoundedBox(sSlice.rx * 2.08, sSlice.ry * 2.08, stripeWidth * 0.35, 0.008 * S, { segments: 4, smoothness: 2.2 });
        for (const borderOffset of [-stripeWidth * 0.55, stripeWidth * 0.55]) {
            const borderMesh = makeMesh(`clownfish_stripe_${index}_border_${borderOffset > 0 ? 'f' : 'r'}`, borderGeo, matTrim);
            borderMesh.position.set(0, sSlice.cy, zPos + borderOffset);
            bodyPivot.add(borderMesh);
        }
    });

    // 3. Head & Facial Features
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.01 * S, L.halfL - 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    }));

    const headSpec = {
        headProfile: 'feline', // Cat profile provides cute rounded vinyl-chibi cheeks
        headLen: L.headLen,
        craniumW: 0.18 * S,
        craniumH: 0.18 * S,
        snoutW: 0.12 * S,
        snoutH: 0.09 * S,
        snoutDrop: 0.01 * S
    };

    const headMesh = markNamedPart(makeMesh('clownfish_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);
    
    // Custom Chibi Vinyl Eye & Mouth setup
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matTrim }, {
        archetypeRole: 'default',
        irisColor: glowEyes ? pal.glow : pal.eye,
        eyeRadius: 0.038 * S,
        skipNose: true
    });

    // 4. Sirip (Fins) & Pectoral Hinge Setup
    buildCreatureFin('clownfish_dorsal_fin', torsoSpec, matFin, {
        scale: S,
        placement: 'dorsal',
        zStart: 0.12 * S,
        zEnd: -0.22 * S,
        finSpan: L.finSpan * 1.15,
        sweepBack: 0.08 * S,
        rayMat: matTrim,
        parent: bodyPivot
    });

    // Cute paddle pectoral fins
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.40, sgn * (110 * Math.PI / 180), -0.01 * S);
        
        const pectoralPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-35, 35], z: [-20, 20] }
        }));
        
        buildCreatureFin(`clownfish_pectoral_${side}`, null, matFin, {
            scale: S,
            placement: `pectoral_${side}`,
            zStart: 0.06 * S,
            zEnd: -0.06 * S,
            finSpan: L.finSpan * 0.95,
            sweepBack: 0.04 * S,
            rayMat: matTrim,
            parent: pectoralPivot
        });
    }

    // Belly pelvic fins
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pelvicPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.10, sgn * (140 * Math.PI / 180), -0.005 * S);
        const pelvicGeo = makeRoundedBox(0.015 * S, 0.06 * S * finScale, 0.04 * S * finScale, 0.005 * S, { segments: 3, smoothness: 2.0 });
        const pelvicFin = makeMesh(`clownfish_pelvic_${side}`, pelvicGeo, matFin);
        pelvicFin.position.set(pelvicPt[0], pelvicPt[1] - 0.02 * S, pelvicPt[2]);
        pelvicFin.rotation.z = sgn * 0.25;
        pelvicFin.rotation.x = 0.15;
        bodyPivot.add(pelvicFin);
    }

    // 5. Tail Swimmer Rig & Caudal Fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'clownfish_tail',
        length: L.tailLen,
        rMid: 0.06 * S,
        rTip: 0.024 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
        });
    }

    // Large rounded paddle-style tail fin
    buildCreatureFin('clownfish_caudal_fluke', null, matFin, {
        scale: S,
        placement: 'caudal',
        zStart: 0.07 * S,
        zEnd: -0.07 * S,
        finSpan: L.finSpan * 1.35,
        sweepBack: 0.06 * S,
        embed: 0.015 * S,
        rayMat: matTrim,
        parent: tailRes.tipBone
    });

    // 6. Sockets & Colliders
    addSocket('head_top', headPivot, [0, 0.11 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_clownfish_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}