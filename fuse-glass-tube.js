// Asset: fuse_glass_tube | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Glass tube cartridge fuse with metallic crimped end caps, visible internal filament & optional lab test cradle.
// Rig: handheld_showcase (core_pivot on X-axis filament core) | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'fuse_glass_tube',
    name: 'Glass Tube Cartridge Fuse',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'electrical_component'],
    sceneTags: ['fuse', 'electronics', 'glass', 'science', 'lab', 'hardware', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nickel_classic', options: ['nickel_classic', 'brass_vintage', 'ceramic_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.86, max: 1.32, step: 0.06 },
        filamentStyle: { type: 'select', group: 'structure', default: 'helical_coil', options: ['helical_coil', 'straight_bead', 'slow_blow_spring'] },
        hasHolderBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard 5A Lab Fuse',
            values: { colorway: 'nickel_classic', accentColor: '', tubeLength: 1.08, filamentStyle: 'helical_coil', hasHolderBase: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Standalone Tube',
            values: { colorway: 'ceramic_lab', accentColor: '', tubeLength: 0.86, filamentStyle: 'straight_bead', hasHolderBase: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Slow-Blow Rig',
            values: { colorway: 'brass_vintage', accentColor: '', tubeLength: 1.32, filamentStyle: 'slow_blow_spring', hasHolderBase: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Energized Overload Glow',
            values: { colorway: 'nickel_classic', accentColor: '#FF9E2C', tubeLength: 1.14, filamentStyle: 'straight_bead', hasHolderBase: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vintage Brass Cartridge',
            values: { colorway: 'brass_vintage', accentColor: '#FFB347', tubeLength: 1.02, filamentStyle: 'helical_coil', hasHolderBase: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ceramic_fuse_block', 'analog_voltmeter_gauge', 'ceramic_knife_switch', 'lab_power_capacitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nickel_classic', 'brass_vintage', 'ceramic_lab'], 'nickel_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeLength = clamp(options.tubeLength, 0.86, 1.32, 1.08);
    const filamentStyle = pick(options.filamentStyle, ['helical_coil', 'straight_bead', 'slow_blow_spring'], 'helical_coil');
    const hasHolderBase = options.hasHolderBase !== undefined ? Boolean(options.hasHolderBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeLength, filamentStyle, hasHolderBase, nightMode, scale: S });

    const PALETTES = {
        nickel_classic: {
            cap: '#C6D0DC', clip: '#B89B5E', plinth: '#2A303A', rubber: '#1F232B',
            copper: '#C87846', ceramic: '#EAE4D8', glass: '#9EDAF8', glow: '#FF9E2C'
        },
        brass_vintage: {
            cap: '#D4A24C', clip: '#9E7432', plinth: '#4A3123', rubber: '#261D18',
            copper: '#D4824E', ceramic: '#F2E7D3', glass: '#AEE2F4', glow: '#FFB347'
        },
        ceramic_lab: {
            cap: '#D5DEE8', clip: '#98A8BA', plinth: '#E6EBF0', rubber: '#2C323C',
            copper: '#C67B4B', ceramic: '#F4F7FA', glass: '#8FD3F4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nickel_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const totalLen = tubeLength * S;
    const halfTotal = totalLen * 0.5;
    const rGlass = 0.124 * S;
    const rCap = 0.140 * S;
    const rCapFlat = 0.104 * S;
    const capLen = 0.215 * S;
    const capInnerX = halfTotal - capLen;
    const glassHalfLen = capInnerX + 0.020 * S;
    const plinthH = hasHolderBase ? 0.148 * S : 0;
    const plinthW = totalLen + 0.36 * S;
    const plinthD = 0.46 * S;
    const footH = 0.026 * S;
    const plinthMidY = (footH - 0.008 * S) + plinthH * 0.5;
    const plinthTopY = (footH - 0.008 * S) + plinthH;
    const tubeY = hasHolderBase ? (plinthTopY + 0.062 * S + rCap) : (0.044 * S + rCap);

    const L = strictLayout({
        S, totalLen, halfTotal, rGlass, rCap, rCapFlat, capLen, capInnerX, glassHalfLen,
        plinthH, plinthW, plinthD, footH, plinthMidY, plinthTopY, tubeY,
        rWire: 0.011 * S, rBead: 0.032 * S, rPost: 0.042 * S, rLed: 0.018 * S,
        clipX: capInnerX + capLen * 0.50
    });

    const matCap = makeMat('mat_fuse_cap', 'metal_hardware', {
        color: pal.cap, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', aoAxis: 'radial_y'
    });
    const matClip = makeMat('mat_fuse_clip', 'metal_hardware', {
        color: pal.clip, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_fuse_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_fuse_plinth', 'primary_surface', {
        color: pal.plinth, roughness: colorway === 'ceramic_lab' ? 0.44 : 0.76, metalness: 0.04,
        microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_fuse_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCeramic = makeMat('mat_fuse_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.74, metalness: 0.02
    });
    const matGlass = makeMat('mat_fuse_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 6
    });
    const matFilament = makeMat('mat_fuse_filament', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.36,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlow = makeMat('mat_fuse_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nickel_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fuse_cap) matByName.mat_fuse_cap.color.set(p.cap);
        if (matByName.mat_fuse_clip) matByName.mat_fuse_clip.color.set(p.clip);
        if (matByName.mat_fuse_copper) matByName.mat_fuse_copper.color.set(p.copper);
        if (matByName.mat_fuse_plinth) {
            matByName.mat_fuse_plinth.color.set(p.plinth);
            matByName.mat_fuse_plinth.roughness = applied.colorway === 'ceramic_lab' ? 0.44 : 0.76;
        }
        if (matByName.mat_fuse_rubber) matByName.mat_fuse_rubber.color.set(p.rubber);
        if (matByName.mat_fuse_ceramic) matByName.mat_fuse_ceramic.color.set(p.ceramic);
        if (matByName.mat_fuse_glass) matByName.mat_fuse_glass.color.set(p.glass);
        if (matByName.mat_fuse_filament) {
            matByName.mat_fuse_filament.color.set(g);
            setDayEmissive(matByName.mat_fuse_filament, g, 0.22);
            setNightEmissive(matByName.mat_fuse_filament, g, 1.65);
        }
        if (matByName.mat_fuse_led_glow) {
            matByName.mat_fuse_led_glow.color.set(g);
            setDayEmissive(matByName.mat_fuse_led_glow, g, 0.30);
            setNightEmissive(matByName.mat_fuse_led_glow, g, 1.55);
        }
    });

    // 1. Metallic End Caps (watertight lathe profiles with tactile crimp grooves)
    const capProfile = [
        [0, 0],
        [L.rGlass * 0.96, 0],
        [L.rCap * 1.02, 0.012 * S],
        [L.rCap, 0.030 * S],
        [L.rCap * 0.94, 0.048 * S],
        [L.rCap, 0.068 * S],
        [L.rCap, L.capLen * 0.62],
        [L.rCap * 0.95, L.capLen * 0.70],
        [L.rCap, L.capLen * 0.78],
        [L.rCap * 0.96, L.capLen * 0.90],
        [L.rCapFlat, L.capLen],
        [0, L.capLen]
    ];
    const capGeo = makeLatheProfile(capProfile, 28, null, 38);
    const capL = markNamedPart(makeMesh('fuse_cap_l', capGeo, matCap));
    capL.rotation.z = Math.PI * 0.5;
    capL.position.set(-L.capInnerX, L.tubeY, 0);
    const capR = markNamedPart(makeMesh('fuse_cap_r', capGeo, matCap));
    capR.rotation.z = -Math.PI * 0.5;
    capR.position.set(L.capInnerX, L.tubeY, 0);
    animGroup.add(capL, capR);
    capGeo.dispose();

    // End Cap Circular Rating Stamps (256px circular decal, zero square overhang)
    const ratingCode = filamentStyle === 'slow_blow_spring' ? 'T5AL' : 'F5AL';
    const matCapStamp = makeCanvasDecal('mat_fuse_cap_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx2d.fillStyle = '#1C212A';
        ctx2d.fill();
        ctx2d.lineWidth = 10;
        ctx2d.strokeStyle = glowHex;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('250V', w * 0.5, h * 0.46, w * 0.72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText(ratingCode, w * 0.5, h * 0.68, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.18 });
    const dStamp = L.rCapFlat * 1.66;
    mountSurfaceDecal('fuse_cap_stamp_l', capL, matCapStamp, [dStamp, dStamp], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('fuse_cap_stamp_r', capR, matCapStamp, [dStamp, dStamp], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Crimp Collars, Epoxy Seal Gaskets, Inner Terminal Plugs & Solder Dimples
    const crimpRingGeo = new THREE.TorusGeometry(L.rCap * 0.99, 0.014 * S, 8, 28);
    const gasketGeo = new THREE.TorusGeometry(L.rGlass * 0.99, 0.012 * S, 8, 24);
    const plugGeo = makeLatheProfile([
        [0, 0], [L.rGlass * 0.72, 0], [L.rGlass * 0.68, 0.026 * S], [L.rGlass * 0.34, 0.044 * S], [0, 0.044 * S]
    ], 18, null, 40);
    const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const crimp = makeMesh(`fuse_crimp_ring_${tag}`, crimpRingGeo, matClip);
        crimp.rotation.y = Math.PI * 0.5;
        crimp.position.set(sx * (L.capInnerX + 0.012 * S), L.tubeY, 0);

        const gasket = makeMesh(`fuse_seal_gasket_${tag}`, gasketGeo, matRubber);
        gasket.rotation.y = Math.PI * 0.5;
        gasket.position.set(sx * (L.capInnerX - 0.004 * S), L.tubeY, 0);

        const plug = makeMesh(`fuse_inner_plug_${tag}`, plugGeo, matCopper);
        plug.rotation.z = sx < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        plug.position.set(sx * (L.capInnerX + 0.008 * S), L.tubeY, 0);

        const studF = makeMesh(`fuse_cap_stud_${tag}_f`, studGeo, matClip);
        studF.position.set(sx * (L.capInnerX + L.capLen * 0.45), L.tubeY, L.rCap - 0.003 * S);
        const studB = makeMesh(`fuse_cap_stud_${tag}_b`, studGeo, matClip);
        studB.position.set(sx * (L.capInnerX + L.capLen * 0.45), L.tubeY, -(L.rCap - 0.003 * S));

        animGroup.add(crimp, gasket, plug, studF, studB);
    }
    crimpRingGeo.dispose();
    gasketGeo.dispose();
    plugGeo.dispose();
    studGeo.dispose();

    // 2. Internal Leads, Solder Joints & Core Filament Pivot (core_pivot)
    const spanHalf = L.capInnerX - 0.036 * S;
    const leadInnerX = spanHalf * 0.52;
    const solderGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const leadGeo = makeTaperedTube(
            [[sx * (L.capInnerX - 0.012 * S), L.tubeY, 0], [sx * leadInnerX, L.tubeY, 0]],
            [L.rWire * 1.35, L.rWire * 1.15], 8, 8
        );
        const lead = makeMesh(`fuse_lead_wire_${tag}`, leadGeo, matCopper);
        const solder = makeMesh(`fuse_solder_joint_${tag}`, solderGeo, matCap);
        solder.position.set(sx * (L.capInnerX - 0.028 * S), L.tubeY, 0);
        animGroup.add(lead, solder);
        leadGeo.dispose();
    }
    solderGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tubeY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (filamentStyle === 'helical_coil') {
        const helixPts = [];
        const helixSteps = 36;
        const turns = 4.5;
        const rHelix = 0.038 * S;
        for (let i = 0; i <= helixSteps; i++) {
            const u = i / helixSteps;
            const x = -leadInnerX + u * (leadInnerX * 2);
            const env = Math.sin(u * Math.PI);
            const ang = u * turns * Math.PI * 2;
            helixPts.push([x, Math.sin(ang) * rHelix * (0.30 + 0.70 * env), Math.cos(ang) * rHelix * (0.30 + 0.70 * env)]);
        }
        const helixGeo = makeTaperedTube(helixPts, L.rWire * 0.88, 44, 8);
        const helixMesh = markNamedPart(makeMesh('fuse_filament_helix', helixGeo, matFilament, false));
        const rodGeo = makeLatheProfile([
            [0, -leadInnerX * 0.92], [0.014 * S, -leadInnerX * 0.92],
            [0.014 * S, leadInnerX * 0.92], [0, leadInnerX * 0.92]
        ], 12);
        const coreRod = makeMesh('fuse_core_ceramic_rod', rodGeo, matCeramic);
        coreRod.rotation.z = -Math.PI * 0.5;
        const beadMesh = makeMesh('fuse_center_bead', new THREE.SphereGeometry(L.rBead, 12, 10), matGlow, false);
        corePivot.add(helixMesh, coreRod, beadMesh);
        helixGeo.dispose();
        rodGeo.dispose();
    } else if (filamentStyle === 'straight_bead') {
        const wavePts = [];
        const steps = 20;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const x = -leadInnerX + u * (leadInnerX * 2);
            const env = Math.sin(u * Math.PI);
            const y = Math.sin(u * Math.PI * 4) * 0.024 * S * env;
            wavePts.push([x, y, 0]);
        }
        const wireGeo = makeTaperedTube(wavePts, L.rWire * 1.05, 24, 8);
        const wireMesh = markNamedPart(makeMesh('fuse_filament_wave', wireGeo, matFilament, false));
        const beadMesh = makeMesh('fuse_center_melt_bead', new THREE.SphereGeometry(L.rBead * 1.25, 14, 10), matGlow, false);
        const sleeveGeo = makeRoundedBox(0.048 * S, 0.038 * S, 0.038 * S, 0.008 * S, 2, 2.4);
        const sleeveL = makeMesh('fuse_thermal_sleeve_l', sleeveGeo, matCeramic);
        sleeveL.position.set(-leadInnerX * 0.56, 0, 0);
        const sleeveR = makeMesh('fuse_thermal_sleeve_r', sleeveGeo, matCeramic);
        sleeveR.position.set(leadInnerX * 0.56, 0, 0);
        corePivot.add(wireMesh, beadMesh, sleeveL, sleeveR);
        wireGeo.dispose();
        sleeveGeo.dispose();
    } else {
        // slow_blow_spring: coiled tension spring on -X, resistive element on +X, center alloy bridge
        const springPts = [];
        const springSteps = 26;
        for (let i = 0; i <= springSteps; i++) {
            const u = i / springSteps;
            const x = -leadInnerX + u * (leadInnerX * 0.92);
            const ang = u * 4.0 * Math.PI * 2;
            const rad = 0.034 * S * Math.sin(Math.min(1, u * 3.5) * Math.PI * 0.5);
            springPts.push([x, Math.sin(ang) * rad, Math.cos(ang) * rad]);
        }
        const springGeo = makeTaperedTube(springPts, L.rWire * 0.92, 30, 8);
        const springMesh = markNamedPart(makeMesh('fuse_slowblow_spring', springGeo, matClip));

        const elemGeo = makeTaperedTube([[0, 0, 0], [leadInnerX * 0.5, 0.016 * S, 0], [leadInnerX, 0, 0]], L.rWire * 1.15, 14, 8);
        const elemMesh = makeMesh('fuse_thermal_element', elemGeo, matFilament, false);

        const bridgeMesh = makeMesh('fuse_alloy_bridge', makeRoundedBox(0.068 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.5), matGlow, false);
        const coreBar = makeMesh('fuse_porcelain_bar', makeRoundedBox(leadInnerX * 0.85, 0.030 * S, 0.030 * S, 0.006 * S, 2, 2.4), matCeramic);
        coreBar.position.set(leadInnerX * 0.48, 0, 0);
        corePivot.add(springMesh, elemMesh, bridgeMesh, coreBar);
        springGeo.dispose();
        elemGeo.dispose();
    }

    // 3. Borosilicate Glass Tube Shell (closed watertight lathe buried inside opaque caps)
    const glassGeo = makeLatheProfile([
        [0, -L.glassHalfLen],
        [L.rGlass, -L.glassHalfLen],
        [L.rGlass, L.glassHalfLen],
        [0, L.glassHalfLen]
    ], 32);
    const glassTube = markNamedPart(makeMesh('fuse_glass_tube', glassGeo, matGlass, false));
    glassTube.rotation.z = -Math.PI * 0.5;
    glassTube.position.set(0, L.tubeY, 0);
    animGroup.add(glassTube);
    glassGeo.dispose();

    const glassRimGeo = new THREE.TorusGeometry(L.rGlass * 0.97, 0.008 * S, 8, 28);
    for (const sx of [-1, 1]) {
        const rim = makeMesh(`fuse_glass_rim_${sx < 0 ? 'l' : 'r'}`, glassRimGeo, matGlass, false);
        rim.rotation.y = Math.PI * 0.5;
        rim.position.set(sx * (L.capInnerX - 0.014 * S), L.tubeY, 0);
        animGroup.add(rim);
    }
    glassRimGeo.dispose();

    // 4. Optional Lab Fuse-Block Test Cradle OR Minimal Silicone Display Chocks
    if (hasHolderBase) {
        const plinth = markNamedPart(makeMesh(
            'fuse_holder_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthMidY, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.009 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`fuse_plinth_foot_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.42), L.footH * 0.5, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Top insulation channel recess
        const topChannel = makeMesh(
            'fuse_top_channel',
            makeRecessedPanel(L.totalLen * 0.86, 0.030 * S, L.plinthD * 0.54, 0.026 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
            matRubber
        );
        topChannel.position.set(0, L.plinthTopY + 0.006 * S, 0);
        animGroup.add(topChannel);

        // Rear busbar bay (BACK 3/4 detail, recess floor strictly proud of -Z plinth face)
        const rearBay = markNamedPart(makeMesh(
            'fuse_rear_busbar_bay',
            makeRecessedPanel(L.totalLen * 0.60, L.plinthH * 0.64, 0.036 * S, 0.022 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }),
            matRubber
        ));
        rearBay.position.set(0, L.plinthMidY, -L.plinthD * 0.5 - 0.010 * S);
        const rearBusbar = makeMesh(
            'fuse_rear_busbar',
            makeRoundedBox(L.totalLen * 0.46, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4),
            matCopper
        );
        rearBusbar.position.set(0, L.plinthMidY, -L.plinthD * 0.5 - 0.014 * S);
        const rearScrewGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 8);
        for (const sx of [-1, 1]) {
            const screw = makeMesh(`fuse_rear_screw_${sx < 0 ? 'l' : 'r'}`, rearScrewGeo, matCap);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * (L.totalLen * 0.19), L.plinthMidY, -L.plinthD * 0.5 - 0.020 * S);
            animGroup.add(screw);
        }
        rearScrewGeo.dispose();
        animGroup.add(rearBay, rearBusbar);

        // Twin Spring-Clip Forks gripping both metal end caps
        const clipPedH = (L.tubeY - L.rCap + 0.012 * S) - (L.plinthTopY - 0.008 * S);
        const clipPedGeo = makeRoundedBox(0.11 * S, clipPedH, 0.18 * S, 0.014 * S, 2, 2.5);
        const jawPts = [];
        const jawR = L.rCap + 0.009 * S;
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const ang = -Math.PI * 0.48 + u * (Math.PI * 0.72);
            jawPts.push([0, Math.sin(ang) * jawR, Math.cos(ang) * jawR]);
        }
        jawPts.push([0, Math.sin(Math.PI * 0.28) * (jawR + 0.028 * S), Math.cos(Math.PI * 0.28) * (jawR + 0.028 * S)]);
        const jawGeo = makeTaperedTube(jawPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 2.2, widthHint: [1, 0, 0] });

        // Twin Lab Binding Posts at outer ends
        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.15, 0], [L.rPost * 1.15, 0.024 * S],
            [L.rPost * 0.78, 0.032 * S], [L.rPost * 0.78, 0.072 * S],
            [L.rPost * 1.05, 0.082 * S], [L.rPost * 1.05, 0.125 * S],
            [L.rPost * 0.62, 0.145 * S], [0, 0.145 * S]
        ], 18, null, 36);

        for (const sx of [-1, 1]) {
            const tag = sx < 0 ? 'l' : 'r';
            const ped = markNamedPart(makeMesh(`fuse_clip_pedestal_${tag}`, clipPedGeo, matClip));
            ped.position.set(sx * L.clipX, (L.plinthTopY - 0.008 * S) + clipPedH * 0.5, 0);

            const jawF = makeMesh(`fuse_clip_jaw_${tag}_f`, jawGeo, matClip);
            jawF.position.set(sx * L.clipX, L.tubeY, 0);
            const jawB = makeMesh(`fuse_clip_jaw_${tag}_b`, jawGeo, matClip);
            jawB.rotation.y = Math.PI;
            jawB.position.set(sx * L.clipX, L.tubeY, 0);

            const post = markNamedPart(makeMesh(`fuse_binding_post_${tag}`, postGeo, matCap));
            post.position.set(sx * (L.plinthW * 0.43), L.plinthTopY - 0.008 * S, 0);
            const postBase = makeMesh(`fuse_post_insulator_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.4), matRubber);
            postBase.position.set(sx * (L.plinthW * 0.43), L.plinthTopY + 0.006 * S, 0);

            animGroup.add(ped, jawF, jawB, post, postBase);
        }
        clipPedGeo.dispose();
        jawGeo.dispose();
        postGeo.dispose();

        // Front Spec Plaque (mountOnBounds + mountSurfaceDecal) + Continuity LED
        const plaqueHousing = markNamedPart(makeMesh(
            'fuse_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, 2.55),
            matClip
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [-0.04 * S, 0, 0], animGroup);

        const modeText = filamentStyle === 'slow_blow_spring' ? 'SLOW-BLOW' : 'FAST-BLOW';
        const matPlaque = makeCanvasDecal('mat_fuse_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(`250V  5A  ${ratingCode}`, 34, h * 0.46, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px monospace';
            ctx2d.fillText(`${modeText}  GLASS TUBE`, 34, h * 0.78, w - 68);
        }, {
            width: 512, height: 152,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('fuse_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ledBezel = makeMesh('fuse_led_bezel', makeRoundedBox(0.056 * S, 0.056 * S, 0.030 * S, 0.010 * S, 2, 2.5), matCap);
        mountOnBounds(ledBezel, plinth, '+z', 0.010 * S, [0.22 * S, 0, 0], animGroup);
        const ledDome = makeMesh('fuse_led_dome', new THREE.SphereGeometry(L.rLed, 12, 8), matGlow, false);
        ledDome.position.set(ledBezel.position.x, ledBezel.position.y, ledBezel.position.z + 0.014 * S);
        animGroup.add(ledDome);
    } else {
        // Standalone mode: twin contoured dark-silicone desk display chocks hugging end caps
        const chockH = L.tubeY - L.rCap + 0.022 * S;
        const chockPts = [
            [-0.14 * S, 0], [0.14 * S, 0], [0.12 * S, chockH + 0.036 * S],
            [0.06 * S, chockH], [-0.06 * S, chockH], [-0.12 * S, chockH + 0.036 * S]
        ];
        const chockGeo = makeBeveledExtrude(chockPts, 0.082 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 });
        for (const sx of [-1, 1]) {
            const chock = markNamedPart(makeMesh(`fuse_rest_chock_${sx < 0 ? 'l' : 'r'}`, chockGeo, matRubber));
            chock.position.set(sx * L.clipX, 0, 0);
            animGroup.add(chock);
        }
        chockGeo.dispose();
    }

    // 5. Standard Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.tubeY + L.rCap + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('terminal_l', animGroup, [-L.halfTotal, L.tubeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('terminal_r', animGroup, [L.halfTotal, L.tubeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_fuse_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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