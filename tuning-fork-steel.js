// Asset: tuning_fork_steel | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Steel Acoustic Tuning Fork with Helmholtz Resonance Box, Striker Mallet & Harmonic Wave Rings
export const meta = {
    id: 'tuning_fork_steel',
    name: 'Steel Acoustic Tuning Fork',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'acoustic_instrument', 'science_lab'],
    sceneTags: ['tuning_fork', 'steel', 'acoustic', 'science', 'physics', 'music', 'laboratory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'clinical_chrome', 'vintage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tineLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        hasResonanceBox: { type: 'boolean', group: 'structure', default: true },
        hasAcousticRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'A4 440Hz Lab Steel', values: { colorway: 'brushed_steel', accentColor: '', tineLength: 0.62, hasResonanceBox: true, hasAcousticRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'C5 512Hz Pocket Fork', values: { colorway: 'clinical_chrome', accentColor: '', tineLength: 0.48, hasResonanceBox: false, hasAcousticRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'C4 256Hz Concert Box', values: { colorway: 'vintage_brass', accentColor: '', tineLength: 0.78, hasResonanceBox: true, hasAcousticRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Resonance Study', values: { colorway: 'brushed_steel', accentColor: '#00E5FF', tineLength: 0.68, hasResonanceBox: true, hasAcousticRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pedestal Pitch Reference', values: { colorway: 'clinical_chrome', accentColor: '#FF9E2C', tineLength: 0.54, hasResonanceBox: false, hasAcousticRings: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['acoustic_metronome_brass', 'lab_oscilloscope_crt', 'glass_prism_spectrometer', 'brass_barometer_dial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brushed_steel', 'clinical_chrome', 'vintage_brass'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tineLength = clamp(options.tineLength, 0.48, 0.78, 0.62);
    const hasResonanceBox = options.hasResonanceBox !== undefined ? Boolean(options.hasResonanceBox) : true;
    const hasAcousticRings = options.hasAcousticRings !== undefined ? Boolean(options.hasAcousticRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tineLength, hasResonanceBox, hasAcousticRings, nightMode, scale: S });

    const PALETTES = {
        brushed_steel: { steel: '#B8C4D0', brass: '#D4A24C', wood: '#9C6B3F', darkMetal: '#48515C', rubber: '#262B33', glow: '#00E5FF' },
        clinical_chrome: { steel: '#D8E2EC', brass: '#5D6C7C', wood: '#7D634A', darkMetal: '#37404B', rubber: '#22272F', glow: '#38BDF8' },
        vintage_brass: { steel: '#C9B382', brass: '#D4A24C', wood: '#6E4726', darkMetal: '#453A2E', rubber: '#2A2522', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const freqHz = tineLength >= 0.72 ? 256 : (tineLength <= 0.52 ? 512 : 440);
    const noteLabel = freqHz === 256 ? 'C4' : (freqHz === 512 ? 'C5' : 'A4');

    const footH = 0.034 * S;
    const boxW = 0.68 * S;
    const boxH = 0.22 * S;
    const boxD = 0.42 * S;
    const boxBotY = footH - 0.008 * S;
    const boxTopY = boxBotY + boxH;
    const pedH = 0.11 * S;
    const pedBotY = footH - 0.008 * S;
    const pedTopY = pedBotY + pedH;
    const baseTopY = hasResonanceBox ? boxTopY : pedTopY;
    const colletH = 0.058 * S;
    const stemH = 0.22 * S;
    const saddleY = baseTopY + colletH + stemH - 0.016 * S;
    const tineHalfSpan = 0.115 * S;
    const uBottomY = saddleY + 0.012 * S;
    const uBendTopY = uBottomY + 0.11 * S;
    const tineLen = tineLength * S;
    const tineTopY = uBendTopY + tineLen;

    const L = strictLayout({
        S, footH, boxW, boxH, boxD, boxBotY, boxTopY,
        boxCenterY: boxBotY + boxH * 0.5,
        pedH, pedBotY, pedTopY,
        rPedBase: 0.255 * S, rPedTop: 0.205 * S,
        baseTopY, colletH, stemH, saddleY,
        rStem: 0.028 * S, rKnurl: 0.035 * S,
        tineHalfSpan, uBottomY, uBendTopY, tineLen, tineTopY,
        coreY: uBendTopY + tineLen * 0.56,
        rTine: 0.030 * S,
        rRingOuter: tineHalfSpan + 0.155 * S,
        rRingInner: tineHalfSpan + 0.105 * S,
        rFoot: 0.036 * S
    });

    const matSteel = makeMat('mat_fork_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal', normalScale: 0.25
    });
    const matBrass = makeMat('mat_fork_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_fork_knurl', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82,
        microTexture: true, microKind: 'knurled_grip', normalScale: 0.55
    });
    const matWood = makeMat('mat_fork_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.35
    });
    const matRubber = makeMat('mat_fork_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.30
    });
    const matCavity = makeMat('mat_fork_cavity', 'secondary_trim', {
        color: '#1A1E26', roughness: 0.90, metalness: 0.02
    });
    const matGlow = makeMat('mat_fork_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_fork_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let i = 0; i <= 48; i++) {
            const px = 36 + (i / 48) * 150;
            const py = h * 0.52 + Math.sin((i / 48) * Math.PI * 4) * 26;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${noteLabel} · ${freqHz} Hz`, 206, h * 0.42, w - 236);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('316L STEEL · LAB STD', 206, h * 0.74, w - 236);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matStamp = makeCanvasDecal('mat_fork_saddle_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A313C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#1F2630';
        ctx2d.font = 'bold 64px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${freqHz}`, w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_steel) matByName.mat_fork_steel.color.set(p.steel);
        if (matByName.mat_fork_brass) matByName.mat_fork_brass.color.set(p.brass);
        if (matByName.mat_fork_knurl) matByName.mat_fork_knurl.color.set(p.darkMetal);
        if (matByName.mat_fork_wood) matByName.mat_fork_wood.color.set(p.wood);
        if (matByName.mat_fork_rubber) matByName.mat_fork_rubber.color.set(p.rubber);
        if (matByName.mat_fork_glow) {
            matByName.mat_fork_glow.color.set(g);
            setDayEmissive(matByName.mat_fork_glow, g, 0.30);
            setNightEmissive(matByName.mat_fork_glow, g, 1.45);
        }
        if (matByName.mat_fork_plaque_decal) {
            setDayEmissive(matByName.mat_fork_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_fork_plaque_decal, g, 1.25);
        }
    });

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
        [L.rFoot * 0.85, L.footH], [0, L.footH]
    ], 14);

    let plaqueHost = null;

    if (hasResonanceBox) {
        const resBox = markNamedPart(makeMesh(
            'resonance_box_body',
            makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.022 * S, 3, roleProfile.smoothness),
            matWood
        ));
        resBox.position.set(0, L.boxCenterY, 0);
        animGroup.add(resBox);
        plaqueHost = resBox;

        const trimTop = makeMesh(
            'resonance_box_top_inlay',
            makeRoundedBox(L.boxW * 0.92, 0.014 * S, L.boxD * 0.88, 0.006 * S, 2, 2.5),
            matBrass
        );
        trimTop.position.set(0, L.boxTopY + 0.002 * S, 0);
        animGroup.add(trimTop);

        const portPanel = markNamedPart(makeMesh(
            'resonance_soundport_frame',
            makeRecessedPanel(0.044 * S, L.boxH * 0.64, L.boxD * 0.64, 0.026 * S, 0.024 * S, 0.006 * S, { face: '+x' }),
            matCavity
        ));
        portPanel.position.set(L.boxW * 0.5 + 0.008 * S, L.boxCenterY, 0);
        animGroup.add(portPanel);

        const rearVent = makeMesh(
            'resonance_rear_louver',
            makeRecessedPanel(L.boxW * 0.52, L.boxH * 0.46, 0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S, { face: '-z' }),
            matDarkMetal
        );
        rearVent.position.set(0, L.boxCenterY, -(L.boxD * 0.5 + 0.006 * S));
        animGroup.add(rearVent);

        const sidePlateL = makeMesh(
            'resonance_side_damper_l',
            makeRoundedBox(0.020 * S, L.boxH * 0.48, L.boxD * 0.52, 0.006 * S, 2, 2.4),
            matBrass
        );
        sidePlateL.position.set(-(L.boxW * 0.5 + 0.004 * S), L.boxCenterY, 0);
        animGroup.add(sidePlateL);

        const cornerGeo = makeRoundedBox(0.048 * S, L.boxH + 0.012 * S, 0.048 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`resonance_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.boxW * 0.40), 0, sz * (L.boxD * 0.36));
                animGroup.add(foot);

                const corner = makeMesh(`resonance_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matDarkMetal);
                corner.position.set(sx * (L.boxW * 0.485), L.boxCenterY, sz * (L.boxD * 0.48));
                animGroup.add(corner);
            }
        }
        cornerGeo.dispose();

        const malletX = -L.boxW * 0.33;
        const cradleGeo = makeRoundedBox(0.034 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        for (const [idx, mz] of [-0.075 * S, 0.065 * S].entries()) {
            const clip = makeMesh(`mallet_cradle_${idx + 1}`, cradleGeo, matBrass);
            clip.position.set(malletX, L.boxTopY + 0.014 * S, mz);
            animGroup.add(clip);
        }
        cradleGeo.dispose();

        const malletShaftGeo = makeLatheProfile([
            [0, -0.135 * S], [0.012 * S, -0.135 * S], [0.012 * S, -0.115 * S],
            [0.009 * S, -0.105 * S], [0.010 * S, 0.105 * S], [0, 0.105 * S]
        ], 12);
        const malletShaft = markNamedPart(makeMesh('striker_mallet_handle', malletShaftGeo, matSteel));
        malletShaft.rotation.x = Math.PI * 0.5;
        malletShaft.position.set(malletX, L.boxTopY + 0.034 * S, 0);
        animGroup.add(malletShaft);

        const malletHeadGeo = new THREE.SphereGeometry(0.028 * S, 14, 10);
        const malletHead = makeMesh('striker_mallet_head', malletHeadGeo, matRubber);
        malletHead.position.set(malletX, L.boxTopY + 0.034 * S, 0.118 * S);
        animGroup.add(malletHead);
        malletHeadGeo.dispose();
    } else {
        const pedGeo = makeLatheProfile([
            [0, 0], [L.rPedBase, 0], [L.rPedBase, L.pedH * 0.42],
            [L.rPedTop + 0.018 * S, L.pedH * 0.56], [L.rPedTop + 0.018 * S, L.pedH * 0.86],
            [L.rPedTop, L.pedH], [0, L.pedH]
        ], 24);
        const pedDisc = markNamedPart(makeMesh('pedestal_base_disc', pedGeo, matDarkMetal));
        pedDisc.position.set(0, L.pedBotY, 0);
        animGroup.add(pedDisc);
        plaqueHost = pedDisc;

        const pedRingGeo = new THREE.TorusGeometry(L.rPedTop + 0.014 * S, 0.010 * S, 8, 28);
        const pedRing = makeMesh('pedestal_trim_ring', pedRingGeo, matBrass);
        pedRing.rotation.x = Math.PI * 0.5;
        pedRing.position.set(0, L.pedTopY - 0.018 * S, 0);
        animGroup.add(pedRing);
        pedRingGeo.dispose();

        const pedPadGeo = makeLatheProfile([
            [0, 0], [L.rPedTop * 0.86, 0], [L.rPedTop * 0.84, 0.012 * S], [0, 0.012 * S]
        ], 20);
        const pedPad = makeMesh('pedestal_damping_pad', pedPadGeo, matRubber);
        pedPad.position.set(0, L.pedTopY - 0.004 * S, 0);
        animGroup.add(pedPad);

        const rearPlate = makeMesh(
            'pedestal_rear_plate',
            makeRoundedBox(0.16 * S, 0.062 * S, 0.026 * S, 0.008 * S, 2, 2.5),
            matBrass
        );
        mountOnBounds(rearPlate, pedDisc, '-z', 0.012 * S, [0, 0, 0], animGroup);

        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const foot = makeMesh(`pedestal_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(Math.cos(ang) * (L.rPedBase * 0.76), 0, Math.sin(ang) * (L.rPedBase * 0.76));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueW = hasResonanceBox ? 0.34 * S : 0.25 * S;
    const plaqueH = hasResonanceBox ? 0.105 * S : 0.078 * S;
    const plaqueBezel = markNamedPart(makeMesh(
        'fork_plaque_bezel',
        makeRoundedBox(plaqueW, plaqueH, 0.036 * S, 0.010 * S, 2, 2.5),
        matBrass
    ));
    mountOnBounds(plaqueBezel, plaqueHost, '+z', 0.012 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal(
        'fork_plaque_face', plaqueBezel, matPlaque,
        [plaqueW * 0.86, plaqueH * 0.78],
        { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup }
    );

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
        riv.position.set(sx * (plaqueW * 0.45), plaqueBezel.position.y, plaqueBezel.position.z + 0.017 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const gasketGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.016 * S], [0.076 * S, 0.020 * S], [0, 0.020 * S]
    ], 20);
    const gasket = makeMesh('fork_damping_gasket', gasketGeo, matRubber);
    gasket.position.set(0, L.baseTopY - 0.006 * S, 0);
    animGroup.add(gasket);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.074 * S, 0], [0.074 * S, 0.022 * S], [0.056 * S, 0.028 * S],
        [0.056 * S, L.colletH], [0.044 * S, L.colletH + 0.010 * S], [0, L.colletH + 0.010 * S]
    ], 18);
    const colletFlange = markNamedPart(makeMesh('fork_collet_flange', flangeGeo, matBrass));
    colletFlange.position.set(0, L.baseTopY + 0.008 * S, 0);
    animGroup.add(colletFlange);

    const hexNutGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.028 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]
    ], 6);
    const hexNut = makeMesh('fork_collet_nut', bakeConvexEdgeHighlight(makeFaceted(hexNutGeo)), matDarkMetal);
    hexNut.position.set(0, L.baseTopY + 0.030 * S, 0);
    animGroup.add(hexNut);

    const stemGeo = makeLatheProfile([
        [0, 0], [L.rStem * 1.15, 0], [L.rStem * 1.15, 0.024 * S],
        [L.rStem, 0.038 * S], [L.rStem * 0.96, L.stemH * 0.78],
        [L.rStem * 1.24, L.stemH], [0, L.stemH]
    ], 18);
    const stemMesh = markNamedPart(makeMesh('fork_stem_shaft', stemGeo, matSteel));
    stemMesh.position.set(0, L.baseTopY + L.colletH - 0.018 * S, 0);
    animGroup.add(stemMesh);

    const knurlGeo = makeLatheProfile([
        [0, 0], [L.rKnurl * 0.94, 0], [L.rKnurl, 0.008 * S],
        [L.rKnurl, 0.092 * S], [L.rKnurl * 0.94, 0.100 * S], [0, 0.100 * S]
    ], 18);
    const knurlSleeve = makeMesh('fork_stem_knurl', knurlGeo, matDarkMetal);
    knurlSleeve.position.set(0, L.baseTopY + L.colletH + 0.034 * S, 0);
    animGroup.add(knurlSleeve);

    const saddle = markNamedPart(makeMesh(
        'fork_saddle_collar',
        makeRoundedBox(0.118 * S, 0.074 * S, 0.068 * S, 0.018 * S, 3, 2.5),
        matSteel
    ));
    saddle.position.set(0, L.saddleY, 0);
    animGroup.add(saddle);

    mountSurfaceDecal(
        'fork_saddle_stamp', saddle, matStamp,
        [0.078 * S, 0.040 * S],
        { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup }
    );

    const uPoints = [];
    const uRadii = [];
    const bendR_x = L.tineHalfSpan;
    const bendR_y = L.uBendTopY - L.uBottomY;
    uPoints.push([-bendR_x, L.tineTopY, 0], [-bendR_x, L.uBendTopY + L.tineLen * 0.66, 0], [-bendR_x, L.uBendTopY + L.tineLen * 0.33, 0]);
    uRadii.push(L.rTine * 0.94, L.rTine * 0.98, L.rTine);
    for (let i = 0; i <= 8; i++) {
        const ang = Math.PI + (i / 8) * Math.PI;
        const px = Math.cos(ang) * bendR_x;
        const py = L.uBendTopY + Math.sin(ang) * bendR_y;
        const shoulderBoost = 1.0 + 0.18 * Math.pow(Math.sin((i / 8) * Math.PI), 2);
        uPoints.push([px, py, 0]);
        uRadii.push(L.rTine * shoulderBoost);
    }
    uPoints.push([bendR_x, L.uBendTopY + L.tineLen * 0.33, 0], [bendR_x, L.uBendTopY + L.tineLen * 0.66, 0], [bendR_x, L.tineTopY, 0]);
    uRadii.push(L.rTine, L.rTine * 0.98, L.rTine * 0.94);

    const uProngsGeo = makeTaperedTube(uPoints, uRadii, 48, 12, {
        profile: 'rect', squareness: 0.72, aspect: 0.68, normalHint: [0, 0, 1], capEnds: true
    });
    const uProngs = markNamedPart(makeMesh('fork_u_prongs', uProngsGeo, matSteel));
    animGroup.add(uProngs);

    const capGeo = makeRoundedBox(L.rTine * 2.02, 0.022 * S, L.rTine * 1.44, 0.006 * S, 2, 2.5);
    const ribGeo = makeRoundedBox(0.016 * S, 0.095 * S, L.rTine * 0.92, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'r' : 'l';
        const cap = makeMesh(`fork_tine_cap_${tag}`, capGeo, matBrass);
        cap.position.set(sx * L.tineHalfSpan, L.tineTopY + 0.004 * S, 0);
        animGroup.add(cap);

        const rib = makeMesh(`fork_shoulder_rib_${tag}`, ribGeo, matDarkMetal);
        rib.position.set(sx * (L.tineHalfSpan + L.rTine * 0.88), L.uBendTopY + 0.065 * S, 0);
        animGroup.add(rib);
    }
    capGeo.dispose();
    ribGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));
    const coreMesh = makeMesh('fork_harmonic_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0))), matGlow, false);
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);

    if (hasAcousticRings) {
        const clampY = L.uBendTopY + L.tineLen * 0.36;
        const clampGeo = makeRoundedBox(L.rTine * 2.45, 0.048 * S, L.rTine * 1.78, 0.008 * S, 2, 2.5);
        const screwGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.012 * S, 0.024 * S],
            [0.022 * S, 0.026 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'r' : 'l';
            const clampMesh = makeMesh(`fork_pitch_weight_${tag}`, clampGeo, matBrass);
            clampMesh.position.set(sx * L.tineHalfSpan, clampY, 0);
            animGroup.add(clampMesh);

            const screw = makeMesh(`fork_pitch_thumbscrew_${tag}`, screwGeo, matDarkMetal);
            screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            screw.position.set(sx * (L.tineHalfSpan + L.rTine * 1.15), clampY, 0);
            animGroup.add(screw);
        }
        clampGeo.dispose();
        screwGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
        }));
        const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.011 * S, 8, 32);
        const outerRing = makeMesh('fork_acoustic_ring_outer', outerRingGeo, matBrass, false);
        outerRing.rotation.set(0.32, 0, 0.18);
        outerRing.userData.allowFloat = true;
        ringPivot.add(outerRing);
        outerRingGeo.dispose();

        const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.008 * S, 8, 28);
        const innerRing = makeMesh('fork_acoustic_ring_inner', innerRingGeo, matGlow, false);
        innerRing.rotation.set(-0.28, 0, -0.22);
        innerRing.userData.allowFloat = true;
        ringPivot.add(innerRing);
        innerRingGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.tineTopY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_tuning_fork_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}