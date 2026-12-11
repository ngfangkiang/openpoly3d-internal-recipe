// Asset: giant_magnifying_lens | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized giant optical magnifying lens on a display plinth with turned handle,
// rotating vernier focus ring, articulated side loupe, and illuminated specimen prism stage.

export const meta = {
    id: 'giant_magnifying_lens',
    name: 'Giant Magnifying Lens',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_instrument', 'orbital_icon'],
    sceneTags: ['science', 'optics', 'magnifying_lens', 'detective', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_walnut', options: ['brass_walnut', 'lab_chrome', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.42, step: 0.03 },
        hasCalibrationRing: { type: 'boolean', group: 'structure', default: true },
        hasSideLoupe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brass & Walnut Hero',
            values: { colorway: 'brass_walnut', accentColor: '', lensRadius: 0.36, hasCalibrationRing: true, hasSideLoupe: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lab Lens',
            values: { colorway: 'lab_chrome', accentColor: '', lensRadius: 0.30, hasCalibrationRing: false, hasSideLoupe: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Scope',
            values: { colorway: 'obsidian_gold', accentColor: '', lensRadius: 0.42, hasCalibrationRing: true, hasSideLoupe: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Optical Lab',
            values: { colorway: 'lab_chrome', accentColor: '#00E5FF', lensRadius: 0.36, hasCalibrationRing: true, hasSideLoupe: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Curator Loupe Edition',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', lensRadius: 0.39, hasCalibrationRing: false, hasSideLoupe: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['antique_brass_microscope', 'optical_prism_bench', 'astronomical_orrery_stand', 'botanical_specimen_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_walnut', 'lab_chrome', 'obsidian_gold'], 'brass_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensRadius = clamp(options.lensRadius, 0.30, 0.42, 0.36);
    const hasCalibrationRing = options.hasCalibrationRing !== undefined ? Boolean(options.hasCalibrationRing) : true;
    const hasSideLoupe = options.hasSideLoupe !== undefined ? Boolean(options.hasSideLoupe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, lensRadius, hasCalibrationRing, hasSideLoupe, nightMode, scale: S });

    const PALETTES = {
        brass_walnut: {
            metal: '#D4A24C',
            trimDark: '#3A414A',
            handle: '#7D4E2B',
            plinth: '#2A2F38',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        lab_chrome: {
            metal: '#C2CEDB',
            trimDark: '#3B4859',
            handle: '#4C5A6B',
            plinth: '#232A34',
            glass: '#A4E4FF',
            glow: '#00E5FF'
        },
        obsidian_gold: {
            metal: '#DDA84F',
            trimDark: '#262A33',
            handle: '#3B2C26',
            plinth: '#1D2028',
            glass: '#92D8F8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rOuter = lensRadius * S;
    const bezelThick = 0.056 * S;
    const rInner = rOuter - bezelThick;
    const bezelD = 0.088 * S;
    const plinthH = 0.145 * S;
    const handleH = 0.36 * S;
    const bolsterH = 0.082 * S;
    const handleZ = -0.075 * S;
    const stageZ = 0.165 * S;
    const lensCenterY = plinthH + handleH + bolsterH + rOuter - 0.018 * S;

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.64 * S,
        handleZ,
        stageZ,
        handleH,
        bolsterH,
        rSocket: 0.092 * S,
        rHandle: 0.048 * S,
        rOuter,
        rInner,
        rLens: rInner + 0.014 * S,
        bezelD,
        lensCenterY,
        rLoupeOuter: 0.098 * S,
        rLoupeInner: 0.074 * S,
        rStage: 0.082 * S,
        hasCalibrationRing,
        hasSideLoupe
    });

    const matMetal = makeMat('mat_lens_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSpinRing = makeMat('mat_lens_spin_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matTrimDark = makeMat('mat_lens_trim', 'primary_surface', {
        color: pal.trimDark, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.74, hdrClearcoat: 0.45
    });
    const matHandle = makeMat('mat_lens_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matPlinth = makeMat('mat_lens_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false,
        hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
    });
    const matGlow = makeMat('mat_lens_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lens_metal) matByName.mat_lens_metal.color.set(p.metal);
        if (matByName.mat_lens_spin_ring) matByName.mat_lens_spin_ring.color.set(p.metal);
        if (matByName.mat_lens_trim) matByName.mat_lens_trim.color.set(p.trimDark);
        if (matByName.mat_lens_handle) matByName.mat_lens_handle.color.set(p.handle);
        if (matByName.mat_lens_plinth) matByName.mat_lens_plinth.color.set(p.plinth);
        if (matByName.mat_lens_glass) matByName.mat_lens_glass.color.set(p.glass);
        if (matByName.mat_lens_glow) {
            matByName.mat_lens_glow.color.set(g);
            setDayEmissive(matByName.mat_lens_glow, g, 0.30);
            setNightEmissive(matByName.mat_lens_glow, g, 1.45);
        }
    });

    const ringSeg = lodSeg(36, 20);
    const latheSeg = lodSeg(24, 14);

    // 1. Sculpted Display Plinth, Corner Feet, Front Calibration Plaque & Rear Service Plate
    const plinth = markNamedPart(makeMesh(
        'lens_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinth);

    const plinthTopTrim = makeMesh(
        'lens_plinth_deck_trim',
        makeRoundedBox(L.plinthW - 0.048 * S, 0.022 * S, L.plinthD - 0.048 * S, 0.012 * S, 2, roleProfile.smoothness),
        matTrimDark
    );
    plinthTopTrim.position.set(0, L.plinthH + 0.016 * S, 0);
    animGroup.add(plinthTopTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`lens_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'lens_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_lens_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2F6FC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('10x OPTICAL LENS', w * 0.5, h * 0.38, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('f = 240mm · APOCHROMAT', w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('lens_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPanel = makeMesh(
        'lens_plinth_rear_panel',
        makeRecessedPanel(0.38 * S, 0.084 * S, 0.028 * S, 0.016 * S, 0.016 * S, 0.005 * S),
        matTrimDark
    );
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(rearPanel);

    // 2. Plinth Brass Cradle Socket, Iconic Turned Handle & Neck Bolster
    const socketGeo = makeLatheProfile([
        [0, 0],
        [L.rSocket * 1.12, 0],
        [L.rSocket * 1.12, 0.022 * S],
        [L.rSocket * 0.92, 0.044 * S],
        [L.rSocket * 0.74, 0.072 * S],
        [L.rSocket * 0.78, 0.088 * S],
        [0, 0.088 * S]
    ], latheSeg, null, 38);
    const cradleSocket = markNamedPart(makeMesh('lens_handle_socket', socketGeo, matMetal));
    cradleSocket.position.set(0, L.plinthH + 0.010 * S, L.handleZ);
    animGroup.add(cradleSocket);

    const handleGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.82, 0],
        [L.rHandle * 1.05, 0.03 * S],
        [L.rHandle * 1.18, L.handleH * 0.28],
        [L.rHandle * 1.12, L.handleH * 0.55],
        [L.rHandle * 0.92, L.handleH * 0.82],
        [L.rHandle * 0.86, L.handleH],
        [0, L.handleH]
    ], latheSeg, null, 45);
    const handleMesh = markNamedPart(makeMesh('lens_turned_handle', handleGeo, matHandle));
    handleMesh.position.set(0, L.plinthH + 0.062 * S, L.handleZ);
    animGroup.add(handleMesh);

    const ferruleY = [0.06 * S, L.handleH * 0.48, L.handleH - 0.028 * S];
    const ferruleGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rHandle * 1.24, -0.012 * S],
        [L.rHandle * 1.28, 0],
        [L.rHandle * 1.24, 0.012 * S],
        [0, 0.012 * S]
    ], latheSeg, null, 35);
    for (const [idx, fy] of ferruleY.entries()) {
        const ring = makeMesh(`lens_handle_ferrule_${idx + 1}`, ferruleGeo, matMetal);
        ring.position.set(0, L.plinthH + 0.062 * S + fy, L.handleZ);
        animGroup.add(ring);
    }
    ferruleGeo.dispose();

    const bolsterGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 1.08, 0],
        [L.rHandle * 1.20, L.bolsterH * 0.25],
        [L.rHandle * 0.96, L.bolsterH * 0.55],
        [L.rHandle * 1.28, L.bolsterH * 0.88],
        [L.rHandle * 1.32, L.bolsterH + 0.022 * S],
        [0, L.bolsterH + 0.022 * S]
    ], latheSeg, null, 36);
    const bolsterMesh = markNamedPart(makeMesh('lens_neck_bolster', bolsterGeo, matMetal));
    bolsterMesh.position.set(0, L.plinthH + 0.062 * S + L.handleH - 0.018 * S, L.handleZ);
    animGroup.add(bolsterMesh);

    const collarPinGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`lens_bolster_pin_${sx > 0 ? 'l' : 'r'}`, collarPinGeo, matTrimDark);
        pin.position.set(sx * (L.rHandle * 1.18), L.plinthH + 0.062 * S + L.handleH + L.bolsterH * 0.45, L.handleZ);
        animGroup.add(pin);
    }
    collarPinGeo.dispose();

    // 3. Giant Optical Lens Bezel, Biconvex Glass, Inner Illumination Ring & Hardware
    const halfD = L.bezelD * 0.5;
    const bezelProfile = [
        [L.rInner, -halfD * 0.72],
        [L.rInner + 0.014 * S, -halfD],
        [L.rOuter - 0.014 * S, -halfD],
        [L.rOuter, -halfD * 0.76],
        [L.rOuter + 0.010 * S, -halfD * 0.28],
        [L.rOuter + 0.010 * S, halfD * 0.28],
        [L.rOuter, halfD * 0.76],
        [L.rOuter - 0.014 * S, halfD],
        [L.rInner + 0.014 * S, halfD],
        [L.rInner, halfD * 0.72],
        [L.rInner, -halfD * 0.72]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, ringSeg, null, 32);
    const bezelMesh = markNamedPart(makeMesh('lens_outer_bezel', bezelGeo, matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.lensCenterY, L.handleZ);
    animGroup.add(bezelMesh);

    const innerBandGeo = makeLatheProfile([
        [L.rInner - 0.008 * S, -halfD * 0.56],
        [L.rInner + 0.010 * S, -halfD * 0.56],
        [L.rInner + 0.010 * S, halfD * 0.56],
        [L.rInner - 0.008 * S, halfD * 0.56],
        [L.rInner - 0.008 * S, -halfD * 0.56]
    ], ringSeg, null, 30);
    const innerBandMesh = makeMesh('lens_inner_retainer', innerBandGeo, matTrimDark);
    innerBandMesh.rotation.x = Math.PI * 0.5;
    innerBandMesh.position.set(0, L.lensCenterY, L.handleZ);
    animGroup.add(innerBandMesh);

    // Watertight biconvex optical glass dome
    const glassPts = [];
    const lensArcSegs = 8;
    const lensHalfThick = 0.042 * S;
    for (let i = 0; i <= lensArcSegs; i++) {
        const t = i / lensArcSegs;
        const r = Math.sin(t * Math.PI * 0.5) * L.rLens;
        const y = -Math.cos(t * Math.PI * 0.5) * lensHalfThick;
        glassPts.push([r, y]);
    }
    for (let i = lensArcSegs - 1; i >= 0; i--) {
        const t = i / lensArcSegs;
        const r = Math.sin(t * Math.PI * 0.5) * L.rLens;
        const y = Math.cos(t * Math.PI * 0.5) * lensHalfThick;
        glassPts.push([r, y]);
    }
    const glassGeo = makeLatheProfile(glassPts, ringSeg, null, 60);
    const glassMesh = markNamedPart(makeMesh('lens_optical_glass', glassGeo, matGlass, false));
    glassMesh.rotation.x = Math.PI * 0.5;
    glassMesh.position.set(0, L.lensCenterY, L.handleZ);
    animGroup.add(glassMesh);

    // Localized LED optical illumination ring + 4 cardinal ticks
    const glowRingGeo = new THREE.TorusGeometry(L.rInner - 0.006 * S, 0.008 * S, 8, ringSeg);
    const glowRing = makeMesh('lens_reticle_glow_ring', glowRingGeo, matGlow, false);
    glowRing.position.set(0, L.lensCenterY, L.handleZ + halfD * 0.34);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const tickGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const tick = makeMesh(`lens_cardinal_tick_${i + 1}`, tickGeo, matMetal);
        const rTick = L.rInner - 0.012 * S;
        tick.position.set(Math.sin(ang) * rTick, L.lensCenterY + Math.cos(ang) * rTick, L.handleZ + halfD * 0.62);
        tick.rotation.z = -ang;
        animGroup.add(tick);
    }
    tickGeo.dispose();

    // Chunky front & rear bezel bolts (ensures rich back_34 & front_34 detail)
    const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const rBolt = (L.rInner + L.rOuter) * 0.5;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bx = Math.cos(ang) * rBolt;
        const by = L.lensCenterY + Math.sin(ang) * rBolt;
        const boltF = makeMesh(`lens_bezel_bolt_f_${i + 1}`, boltGeo, matTrimDark);
        boltF.position.set(bx, by, L.handleZ + halfD + 0.002 * S);
        const boltB = makeMesh(`lens_bezel_bolt_b_${i + 1}`, boltGeo, matTrimDark);
        boltB.position.set(bx, by, L.handleZ - halfD - 0.002 * S);
        animGroup.add(boltF, boltB);
    }
    boltGeo.dispose();

    // Top crown sight finial & left vernier focus knob
    const crownGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.036 * S, 0.018 * S],
        [0.022 * S, 0.036 * S],
        [0.028 * S, 0.052 * S],
        [0, 0.062 * S]
    ], 14, null, 35);
    const crownFinial = markNamedPart(makeMesh('lens_crown_finial', crownGeo, matMetal));
    crownFinial.position.set(0, L.lensCenterY + L.rOuter - 0.008 * S, L.handleZ);
    animGroup.add(crownFinial);

    const knobGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.026 * S, 0.024 * S],
        [0.038 * S, 0.030 * S],
        [0.038 * S, 0.052 * S],
        [0.030 * S, 0.058 * S],
        [0, 0.058 * S]
    ], 16, null, 32);
    const leftKnob = markNamedPart(makeMesh('lens_focus_knob_l', knobGeo, matTrimDark));
    leftKnob.rotation.z = Math.PI * 0.5;
    leftKnob.position.set(-L.rOuter + 0.008 * S, L.lensCenterY, L.handleZ);
    animGroup.add(leftKnob);

    // 4. Optional Rotating Front Vernier Calibration Ring (structure knob)
    if (L.hasCalibrationRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.lensCenterY, L.handleZ + halfD + 0.016 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const vernierGeo = new THREE.TorusGeometry(L.rOuter - 0.016 * S, 0.014 * S, 8, ringSeg);
        const vernierMesh = makeMesh('lens_vernier_ring', vernierGeo, matSpinRing);
        ringPivot.add(vernierMesh);
        vernierGeo.dispose();

        const tabGeo = makeRoundedBox(0.026 * S, 0.042 * S, 0.026 * S, 0.006 * S, 2, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const tab = makeMesh(`lens_vernier_tab_${i + 1}`, tabGeo, matTrimDark);
            const rTab = L.rOuter - 0.006 * S;
            tab.position.set(Math.cos(ang) * rTab, Math.sin(ang) * rTab, 0);
            tab.rotation.z = ang;
            ringPivot.add(tab);
        }
        tabGeo.dispose();
    }

    // 5. Optional Articulated Side Precision Loupe (structure knob + hero asymmetry)
    if (L.hasSideLoupe) {
        const loupePivot = markNamedPart(mountPivotAtLocal('loupe_pivot', animGroup, [L.rOuter + 0.006 * S, L.lensCenterY + 0.05 * S, L.handleZ], {
            role: 'hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
        }));
        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_offset', { rot: [0, 0.16, 0] });

        const knuckle = makeMesh('loupe_hinge_knuckle', makeRoundedBox(0.044 * S, 0.056 * S, 0.048 * S, 0.010 * S, 2, 2.5), matTrimDark);
        knuckle.position.set(0.008 * S, 0, 0);
        const arm = makeMesh('loupe_swing_arm', makeRoundedBox(0.072 * S, 0.026 * S, 0.028 * S, 0.007 * S, 2, 2.5), matMetal);
        arm.position.set(0.050 * S, 0, 0);

        const loupeCX = 0.078 * S + L.rLoupeOuter;
        const loupeRingGeo = makeLatheProfile([
            [L.rLoupeInner, -0.020 * S],
            [L.rLoupeOuter, -0.020 * S],
            [L.rLoupeOuter, 0.020 * S],
            [L.rLoupeInner, 0.020 * S],
            [L.rLoupeInner, -0.020 * S]
        ], 20, null, 34);
        const loupeRim = markNamedPart(makeMesh('loupe_bezel_ring', loupeRingGeo, matMetal));
        loupeRim.rotation.x = Math.PI * 0.5;
        loupeRim.position.set(loupeCX, 0, 0);

        const loupeGlassGeo = makeLatheProfile([
            [0, -0.016 * S],
            [L.rLoupeInner * 0.65, -0.012 * S],
            [L.rLoupeInner + 0.006 * S, 0],
            [L.rLoupeInner * 0.65, 0.012 * S],
            [0, 0.016 * S]
        ], 18, null, 55);
        const loupeGlass = makeMesh('loupe_optical_glass', loupeGlassGeo, matGlass, false);
        loupeGlass.rotation.x = Math.PI * 0.5;
        loupeGlass.position.set(loupeCX, 0, 0);

        const loupeTab = makeMesh('loupe_thumb_tab', makeRoundedBox(0.030 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.5), matTrimDark);
        loupeTab.position.set(loupeCX + L.rLoupeOuter + 0.010 * S, 0, 0);

        loupeOffset.add(knuckle, arm, loupeRim, loupeGlass, loupeTab);
    }

    // 6. Front Plinth Specimen Stage & Illuminated Optical Calibration Prism (core_pivot)
    const stageGeo = makeLatheProfile([
        [0, 0],
        [L.rStage, 0],
        [L.rStage, 0.018 * S],
        [L.rStage * 0.82, 0.036 * S],
        [L.rStage * 0.88, 0.048 * S],
        [0, 0.048 * S]
    ], 18, null, 36);
    const stageBase = markNamedPart(makeMesh('lens_specimen_stage', stageGeo, matMetal));
    stageBase.position.set(0, L.plinthH + 0.016 * S, L.stageZ);
    animGroup.add(stageBase);

    const stagePad = makeMesh(
        'lens_specimen_pad',
        makeLatheProfile([[0, 0], [L.rStage * 0.72, 0], [L.rStage * 0.72, 0.012 * S], [0, 0.012 * S]], 16, null, 35),
        matTrimDark
    );
    stagePad.position.set(0, L.plinthH + 0.062 * S, L.stageZ);
    animGroup.add(stagePad);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.148 * S, L.stageZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const prismMesh = makeMesh(
        'lens_specimen_prism',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))),
        matGlow,
        false
    );
    prismMesh.userData.allowFloat = true;
    corePivot.add(prismMesh);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.lensCenterY + L.rOuter + 0.14 * S, L.handleZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('specimen_slot', animGroup, [0, L.plinthH + 0.074 * S, L.stageZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_lens_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_lens_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}