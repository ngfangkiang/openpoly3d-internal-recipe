// Asset: wooden_violin_bow | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Concert Violin & Pernambuco Bow on Display Stand / Tabletop Cradle
// Silhouette: Arched figure-8 bouts, ebony fingerboard, carved volute scroll, 4 strings, articulated bow_pivot

export const meta = {
    id: 'wooden_violin_bow',
    name: 'Wooden Violin with Bow',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_prop', 'bow_articulated'],
    sceneTags: ['violin', 'bow', 'music', 'orchestra', 'stage', 'wood', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stradivari_amber', options: ['stradivari_amber', 'cremona_crimson', 'antique_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.04 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        bowPose: { type: 'select', group: 'state', default: 'resting_hook', options: ['resting_hook', 'across_strings', 'angled_display'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stradivari Concert Stand', values: { colorway: 'stradivari_amber', accentColor: '', bodyFullness: 1.0, hasDisplayStand: true, bowPose: 'resting_hook', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tabletop Cradle', values: { colorway: 'stradivari_amber', accentColor: '', bodyFullness: 0.88, hasDisplayStand: false, bowPose: 'angled_display', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cremona Performance Set', values: { colorway: 'cremona_crimson', accentColor: '', bodyFullness: 1.14, hasDisplayStand: true, bowPose: 'across_strings', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Evening Stage Spotlight', values: { colorway: 'cremona_crimson', accentColor: '#FF9E2C', bodyFullness: 1.04, hasDisplayStand: true, bowPose: 'across_strings', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ebony Virtuoso Cradle', values: { colorway: 'antique_ebony', accentColor: '#00E5FF', bodyFullness: 0.96, hasDisplayStand: false, bowPose: 'across_strings', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_music_stand', 'wooden_cello_stand', 'grand_piano_bench', 'velvet_violin_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stradivari_amber', 'cremona_crimson', 'antique_ebony'], 'stradivari_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyFullness = clamp(options.bodyFullness, 0.88, 1.14, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const bowPose = pick(options.bowPose, ['resting_hook', 'across_strings', 'angled_display'], 'resting_hook');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyFullness, hasDisplayStand, bowPose, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stradivari_amber: {
            spruce: '#C67A34', maple: '#9C5221', ebony: '#232024', standWood: '#6E4726',
            velvet: '#8F2432', brass: '#D4A24C', steel: '#C8D3DE', bowWood: '#7F391D',
            hair: '#F5EFE2', bridge: '#DFB67E', glow: '#FF9E2C', decalTint: '#6B3410'
        },
        cremona_crimson: {
            spruce: '#9E3724', maple: '#732118', ebony: '#1E1D22', standWood: '#593622',
            velvet: '#1F3A5F', brass: '#DEB156', steel: '#CFD9E3', bowWood: '#662418',
            hair: '#F7F1E5', bridge: '#E3BE86', glow: '#FFB347', decalTint: '#4A140C'
        },
        antique_ebony: {
            spruce: '#4B3A32', maple: '#362924', ebony: '#1B1A1E', standWood: '#3A3230',
            velvet: '#2A5948', brass: '#C9A86A', steel: '#D2DCE6', bowWood: '#4A2C22',
            hair: '#F3EDE0', bridge: '#D6B17C', glow: '#00E5FF', decalTint: '#221712'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stradivari_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyFullness,
        hasDisplayStand,
        bodyH: 0.365 * S,
        lowerBoutHW: 0.112 * bodyFullness * S,
        waistHW: 0.060 * bodyFullness * S,
        upperBoutHW: 0.090 * bodyFullness * S,
        ribD: 0.036 * S,
        plateD: 0.013 * S,
        frontZ: 0.034 * S,
        neckH: 0.145 * S,
        pegboxH: 0.078 * S,
        bridgeH: 0.029 * S,
        cradleY: (hasDisplayStand ? 0.138 : 0.052) * S,
        cradleZ: (hasDisplayStand ? 0.022 : 0.010) * S,
        tiltX: hasDisplayStand ? -0.17 : -0.11,
        bowLen: 0.650 * S,
        standW: 0.290 * S,
        standD: 0.250 * S,
        standBackH: 0.425 * S
    });

    const matSpruce = makeMat('mat_violin_spruce', 'wood_natural', {
        color: pal.spruce, roughness: 0.34, metalness: 0.03, clearcoat: 0.42, clearcoatRoughness: 0.18,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matMaple = makeMat('mat_violin_maple', 'wood_natural', {
        color: pal.maple, roughness: 0.38, metalness: 0.03, clearcoat: 0.32, clearcoatRoughness: 0.22,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matEbony = makeMat('mat_violin_ebony', 'secondary_trim', {
        color: pal.ebony, roughness: 0.48, metalness: 0.04
    });
    const matBridge = makeMat('mat_violin_bridge', 'wood_natural', {
        color: pal.bridge, roughness: 0.66, metalness: 0.02, microKind: 'wood'
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_violin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_violin_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBowWood = makeMat('mat_bow_pernambuco', 'wood_natural', {
        color: pal.bowWood, roughness: 0.36, metalness: 0.03, clearcoat: 0.38, clearcoatRoughness: 0.20, microKind: 'wood'
    });
    const matHair = makeMat('mat_bow_horsehair', 'cloth_accent', {
        color: pal.hair, roughness: 0.76, metalness: 0.01, microKind: 'cloth'
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: '#25282E', roughness: 0.88, metalness: 0.01, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const fholeDecalMat = makeCanvasDecal('mat_violin_fholes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;

        // Subtle spruce grain & sunburst edge vignette
        const grad = ctx.createRadialGradient(cx, h * 0.52, w * 0.08, cx, h * 0.52, w * 0.48);
        grad.addColorStop(0, 'rgba(255, 224, 170, 0.16)');
        grad.addColorStop(0.7, 'rgba(120, 52, 16, 0.06)');
        grad.addColorStop(1, 'rgba(58, 22, 6, 0.26)');
        ctx.fillStyle = grad;
        ctx.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.90);

        // Twin classical S-shaped f-holes
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.translate(cx + sgn * w * 0.165, h * 0.51);
            ctx.scale(sgn, 1);
            ctx.strokeStyle = '#180E09';
            ctx.fillStyle = '#180E09';

            // Main S-stem
            ctx.lineWidth = w * 0.022;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-w * 0.032, -h * 0.135);
            ctx.bezierCurveTo(w * 0.020, -h * 0.065, -w * 0.015, h * 0.055, w * 0.044, h * 0.145);
            ctx.stroke();

            // Upper circular eye
            ctx.beginPath();
            ctx.arc(-w * 0.038, -h * 0.138, w * 0.020, 0, Math.PI * 2);
            ctx.fill();

            // Lower circular eye
            ctx.beginPath();
            ctx.arc(w * 0.048, h * 0.148, w * 0.026, 0, Math.PI * 2);
            ctx.fill();

            // Classic bridge alignment notches
            ctx.lineWidth = w * 0.011;
            ctx.beginPath();
            ctx.moveTo(-w * 0.018, -h * 0.008);
            ctx.lineTo(w * 0.024, h * 0.008);
            ctx.stroke();
            ctx.restore();
        }

        // Subtle purfling double accent lines at center waist
        ctx.strokeStyle = 'rgba(28, 18, 12, 0.55)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.29, h * 0.10);
        ctx.quadraticCurveTo(cx, h * 0.04, cx + w * 0.29, h * 0.10);
        ctx.stroke();
    }, { size: 512, roughness: 0.42, metalness: 0.02, alphaTest: 0.08, transparent: true });

    const plaqueDecalMat = makeCanvasDecal('mat_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B88938';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B280D';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#241706';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CREMONA · 1715', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stradivari_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_violin_spruce) matByName.mat_violin_spruce.color.set(p.spruce);
        if (matByName.mat_violin_maple) matByName.mat_violin_maple.color.set(p.maple);
        if (matByName.mat_violin_ebony) matByName.mat_violin_ebony.color.set(p.ebony);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_violin_brass) matByName.mat_violin_brass.color.set(p.brass);
        if (matByName.mat_bow_pernambuco) matByName.mat_bow_pernambuco.color.set(p.bowWood);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.18);
            setNightEmissive(matByName.mat_stage_glow, g, 1.45);
        }
    });

    // Helper: Build symmetric classical violin bout contour in XY (y in [0, bodyH])
    function makeViolinOutline(scaleXY) {
        const lw = L.lowerBoutHW * scaleXY;
        const ww = L.waistHW * scaleXY;
        const uw = L.upperBoutHW * scaleXY;
        const h = L.bodyH * scaleXY;
        const yOff = (1 - scaleXY) * L.bodyH * 0.5;
        const rightHalf = [
            [0.0, 0.00],
            [lw * 0.42, 0.015],
            [lw * 0.78, 0.065],
            [lw * 0.98, 0.155],
            [lw * 1.00, 0.255],
            [lw * 0.92, 0.355],
            [lw * 0.76, 0.425],
            [lw * 0.80, 0.455], // lower C-bout corner
            [ww * 1.06, 0.505],
            [ww * 1.00, 0.565], // waist narrowest
            [ww * 1.08, 0.625],
            [uw * 0.88, 0.675], // upper C-bout corner
            [uw * 0.82, 0.705],
            [uw * 0.96, 0.775],
            [uw * 1.00, 0.855],
            [uw * 0.86, 0.935],
            [uw * 0.46, 0.985],
            [0.0, 1.00]
        ];
        const pts = [];
        for (let i = 0; i < rightHalf.length; i++) {
            pts.push([rightHalf[i][0], yOff + rightHalf[i][1] * h]);
        }
        for (let i = rightHalf.length - 2; i >= 1; i--) {
            pts.push([-rightHalf[i][0], yOff + rightHalf[i][1] * h]);
        }
        return pts;
    }

    // ---- 1. Violin Tilted Assembly ----
    const violinTilt = makeGroup('violin_body_assembly');
    violinTilt.position.set(0, L.cradleY, L.cradleZ);
    violinTilt.rotation.x = L.tiltX;
    animGroup.add(violinTilt);

    const ribPts = makeViolinOutline(0.955);
    const platePts = makeViolinOutline(1.0);

    const ribGeo = makeBeveledExtrude(ribPts, L.ribD, 0.003 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.002 * S });
    const ribMesh = markNamedPart(makeMesh('violin_rib_wall', ribGeo, matMaple));
    violinTilt.add(ribMesh);

    const topPlateGeo = makeBeveledExtrude(platePts, L.plateD, 0.007 * S, {
        axis: 'z', bevelDepth: 0.006 * S, bevelSegments: 3, smoothBevel: true, cornerRadius: 0.0025 * S
    });
    const topPlate = markNamedPart(makeMesh('violin_top_plate', topPlateGeo, matSpruce));
    topPlate.position.set(0, 0, L.ribD * 0.5 + L.plateD * 0.5 - 0.003 * S);
    violinTilt.add(topPlate);

    const backPlateGeo = makeBeveledExtrude(platePts, L.plateD, 0.007 * S, {
        axis: 'z', bevelDepth: 0.006 * S, bevelSegments: 3, smoothBevel: true, cornerRadius: 0.0025 * S
    });
    const backPlate = markNamedPart(makeMesh('violin_back_plate', backPlateGeo, matMaple));
    backPlate.position.set(0, 0, -(L.ribD * 0.5 + L.plateD * 0.5 - 0.003 * S));
    violinTilt.add(backPlate);

    // Mount classical f-holes & spruce sunburst decal on unobstructed front soundboard
    mountSurfaceDecal('violin_fholes_decal', topPlate, fholeDecalMat, [L.lowerBoutHW * 1.66, L.bodyH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: violinTilt
    });

    // Rear center maple seam button & back plate trim detail for back_34 richness
    const neckButton = makeMesh('violin_back_button', makeRoundedBox(0.026 * S, 0.024 * S, 0.012 * S, 0.006 * S, 2, 2.3), matMaple);
    neckButton.position.set(0, L.bodyH + 0.004 * S, -L.ribD * 0.5 - 0.008 * S);
    violinTilt.add(neckButton);

    // ---- 2. Neck, Heel, Ebony Fingerboard, Nut, Pegbox, 4 Pegs & Spiral Scroll ----
    const neckHeel = makeMesh('violin_neck_heel', makeRoundedBox(0.030 * S, 0.034 * S, 0.036 * S, 0.009 * S, 2, 2.3), matMaple);
    neckHeel.position.set(0, L.bodyH + 0.008 * S, 0.002 * S);
    violinTilt.add(neckHeel);

    const neckGeo = makeLoftSurface(
        [[0, L.bodyH - 0.008 * S, 0.016 * S], [0, L.bodyH + L.neckH * 0.5, 0.020 * S], [0, L.bodyH + L.neckH + 0.006 * S, 0.018 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.017 * S, scaleY: 0.019 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.014 * S, scaleY: 0.015 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.013 * S, scaleY: 0.014 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] }
    );
    const neckMesh = markNamedPart(makeMesh('violin_neck', neckGeo, matMaple));
    violinTilt.add(neckMesh);

    const fbLen = L.neckH + 0.105 * S;
    const fbY = L.bodyH + L.neckH - fbLen * 0.5;
    const fingerboard = markNamedPart(makeMesh(
        'violin_fingerboard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, fbLen, 0.010 * S, 0.003 * S, { segments: 2, smoothness: 2.5, taper: 0.64, taperAnchor: 'bottom' })),
        matEbony
    ));
    fingerboard.position.set(0, fbY, L.frontZ + 0.010 * S);
    violinTilt.add(fingerboard);

    const nutMesh = makeMesh('violin_nut', makeRoundedBox(0.028 * S, 0.008 * S, 0.013 * S, 0.0025 * S, 1, 2.5), matEbony);
    nutMesh.position.set(0, L.bodyH + L.neckH + 0.003 * S, L.frontZ + 0.011 * S);
    violinTilt.add(nutMesh);

    // Pegbox & Scroll group tilted gracefully backward
    const headGroup = makeGroup('violin_scroll_head');
    headGroup.position.set(0, L.bodyH + L.neckH + 0.004 * S, L.frontZ - 0.002 * S);
    headGroup.rotation.x = -0.15;
    violinTilt.add(headGroup);

    const pegbox = markNamedPart(makeMesh(
        'violin_pegbox',
        makeRecessedPanel(0.028 * S, L.pegboxH, 0.024 * S, 0.0055 * S, 0.016 * S, 0.003 * S, { upAxis: '+z' }),
        matMaple
    ));
    pegbox.position.set(0, L.pegboxH * 0.5, 0);
    headGroup.add(pegbox);

    // 4 Carved Tuning Pegs (2 left +X, 2 right -X)
    const rPegShaft = 0.0042 * S;
    const pegShaftGeo = makeLatheProfile([[0, 0], [rPegShaft, 0], [rPegShaft * 0.85, 0.050 * S], [0, 0.050 * S]], 8);
    const pegConfigs = [
        { name: 'violin_peg_g', side: 1, y: L.pegboxH * 0.24 },
        { name: 'violin_peg_d', side: -1, y: L.pegboxH * 0.42 },
        { name: 'violin_peg_a', side: 1, y: L.pegboxH * 0.62 },
        { name: 'violin_peg_e', side: -1, y: L.pegboxH * 0.80 }
    ];
    for (const pc of pegConfigs) {
        const shaft = makeMesh(`${pc.name}_shaft`, pegShaftGeo, matEbony);
        shaft.position.set(-pc.side * 0.015 * S, pc.y, 0.001 * S);
        shaft.rotation.z = -pc.side * Math.PI * 0.5;
        const paddle = makeMesh(`${pc.name}_head`, makeRoundedBox(0.022 * S, 0.017 * S, 0.007 * S, 0.003 * S, 2, 2.2), matEbony);
        paddle.position.set(pc.side * 0.036 * S, pc.y, 0.001 * S);
        const pip = makeMesh(`${pc.name}_pip`, new THREE.SphereGeometry(0.0032 * S, 6, 6), matBrass);
        pip.position.set(pc.side * 0.047 * S, pc.y, 0.001 * S);
        headGroup.add(shaft, paddle, pip);
    }
    pegShaftGeo.dispose();

    // Iconic Carved Spiral Volute Scroll
    const scrollPts = [];
    const scrollRadii = [];
    const scrollSegs = 18;
    for (let i = 0; i <= scrollSegs; i++) {
        const t = i / scrollSegs;
        const ang = -Math.PI * 0.35 + t * Math.PI * 2.35;
        const rLoop = (0.024 - t * 0.015) * S;
        scrollPts.push([0, L.pegboxH + 0.018 * S + Math.sin(ang) * rLoop, -0.004 * S + Math.cos(ang) * rLoop]);
        scrollRadii.push((0.0145 - t * 0.0068) * S);
    }
    const scrollGeo = makeTaperedTube(scrollPts, scrollRadii, 20, 10, { profile: 'round', capEnds: true, normalHint: [1, 0, 0] });
    const scrollMesh = markNamedPart(makeMesh('violin_scroll_volute', scrollGeo, matMaple));
    headGroup.add(scrollMesh);

    const rScrollEye = 0.0085 * S;
    const scrollEyeGeo = makeLatheProfile([[0, 0], [rScrollEye, 0], [rScrollEye * 0.78, 0.007 * S], [0, 0.008 * S]], 10);
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`violin_scroll_eye_${sgn > 0 ? 'l' : 'r'}`, scrollEyeGeo, matMaple);
        eye.position.set(sgn * 0.010 * S, L.pegboxH + 0.020 * S, -0.003 * S);
        eye.rotation.z = -sgn * Math.PI * 0.5;
        headGroup.add(eye);
    }
    scrollEyeGeo.dispose();

    // ---- 3. Bridge, Tailpiece, Fine Tuners, Endpin, 4 Strings & Asymmetric Chinrest ----
    const bridgeY = L.bodyH * 0.535;
    const bridgePts = [
        [-0.021 * S, 0], [-0.012 * S, 0], [-0.010 * S, 0.006 * S], [0.010 * S, 0.006 * S],
        [0.012 * S, 0], [0.021 * S, 0], [0.023 * S, L.bridgeH * 0.78],
        [0.012 * S, L.bridgeH * 0.96], [0, L.bridgeH], [-0.012 * S, L.bridgeH * 0.96], [-0.023 * S, L.bridgeH * 0.78]
    ];
    const bridgeGeo = makeBeveledExtrude(bridgePts, 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    const bridgeMesh = markNamedPart(makeMesh('violin_bridge', bridgeGeo, matBridge));
    bridgeMesh.rotation.x = Math.PI * 0.5;
    bridgeMesh.position.set(0, bridgeY, L.frontZ - 0.003 * S);
    violinTilt.add(bridgeMesh);

    // Ebony Tailpiece + Fine Tuners + Mother-of-Pearl Inlay + Endpin
    const tailpiece = markNamedPart(makeMesh(
        'violin_tailpiece',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.112 * S, 0.009 * S, 0.003 * S, { segments: 2, smoothness: 2.4, taper: 1.55, taperAnchor: 'bottom' })),
        matEbony
    ));
    tailpiece.position.set(0, 0.088 * S, L.frontZ + 0.013 * S);
    tailpiece.rotation.x = -0.06;
    violinTilt.add(tailpiece);

    const tailInlay = makeMesh('violin_tailpiece_inlay', new THREE.SphereGeometry(0.0045 * S, 8, 6), matGlow, false);
    tailInlay.scale.set(1.0, 1.4, 0.45);
    tailInlay.position.set(0, 0.056 * S, L.frontZ + 0.018 * S);
    violinTilt.add(tailInlay);

    const endpinGeo = makeLatheProfile([[0, 0], [0.0085 * S, 0], [0.0095 * S, 0.008 * S], [0.006 * S, 0.014 * S], [0, 0.015 * S]], 10);
    const endpin = makeMesh('violin_endpin', endpinGeo, matEbony);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, 0.005 * S, 0);
    violinTilt.add(endpin);
    endpinGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `violin_tailgut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.005 * S, 0.002 * S, 0.004 * S],
            [sgn * 0.006 * S, 0.036 * S, L.frontZ + 0.009 * S],
            0.0018 * S, matEbony, { parent: violinTilt, embed: 0.004 * S }
        );
    }

    // 4 Fine Tuners & 4 Tensioned Metal Strings (G, D, A, E)
    const stringNames = ['g', 'd', 'a', 'e'];
    const stringRadii = [0.0019 * S, 0.0017 * S, 0.0015 * S, 0.0013 * S];
    for (let i = 0; i < 4; i++) {
        const u = (i - 1.5) / 1.5;
        const xTail = u * 0.0135 * S;
        const xBridge = u * 0.0155 * S;
        const xNut = u * 0.0095 * S;
        const archZ = (1 - u * u * 0.28) * L.bridgeH;

        const tuner = makeMesh(`violin_tuner_${stringNames[i]}`, new THREE.CylinderGeometry(0.0032 * S, 0.0026 * S, 0.007 * S, 8), matBrass);
        tuner.rotation.x = Math.PI * 0.5;
        tuner.position.set(xTail, 0.132 * S, L.frontZ + 0.019 * S);
        violinTilt.add(tuner);

        const pTail = [xTail, 0.138 * S, L.frontZ + 0.019 * S];
        const pBridge = [xBridge, bridgeY, L.frontZ + archZ - 0.002 * S];
        const pNut = [xNut, L.bodyH + L.neckH + 0.003 * S, L.frontZ + 0.018 * S];

        makeStrutBetween(`violin_string_low_${stringNames[i]}`, pTail, pBridge, stringRadii[i], matSteel, { parent: violinTilt, embed: 0.002 * S, radialSeg: 6 });
        makeStrutBetween(`violin_string_up_${stringNames[i]}`, pBridge, pNut, stringRadii[i], matSteel, { parent: violinTilt, embed: 0.002 * S, radialSeg: 6 });
    }

    // Macro Asymmetry: Sculpted Ebony Chinrest (+X Lower Bout) + Twin Brass Barrel Clamps
    const chinrest = markNamedPart(makeMesh(
        'violin_chinrest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.015 * S, 0.007 * S, 2, 2.2)),
        matEbony
    ));
    chinrest.position.set(L.lowerBoutHW * 0.46, 0.048 * S, L.frontZ + 0.014 * S);
    chinrest.rotation.set(0.08, -0.10, -0.34);
    violinTilt.add(chinrest);

    for (let i = 0; i < 2; i++) {
        const cx = L.lowerBoutHW * (0.34 + i * 0.24);
        const cy = (0.022 + i * 0.012) * S;
        makeStrutBetween(
            `violin_chinrest_clamp_${i + 1}`,
            [cx, cy, -L.frontZ + 0.004 * S],
            [cx, cy + 0.004 * S, L.frontZ + 0.012 * S],
            0.0032 * S, matBrass, { parent: violinTilt, embed: 0.004 * S }
        );
    }

    // ---- 4. Display Stand (hasDisplayStand: true) OR Tabletop Velvet Cradle (hasDisplayStand: false) ----
    if (hasDisplayStand) {
        const legHalfX = L.standW * 0.44;
        const legFrontZ = L.standD * 0.46;
        const legRearZ = -L.standD * 0.48;
        const rFoot = 0.014 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            // Angled A-frame backrest upright
            makeStrutBetween(
                `stand_upright_${tag}`,
                [sgn * legHalfX * 0.88, 0.018 * S, legFrontZ - 0.02 * S],
                [sgn * legHalfX * 0.54, L.standBackH, legRearZ * 0.36],
                [0.015 * S, 0.012 * S], matStandWood, { parent: animGroup, embed: 0.010 * S }
            );
            // Rear A-frame stabilizing strut
            makeStrutBetween(
                `stand_rear_leg_${tag}`,
                [sgn * legHalfX * 0.88, 0.018 * S, legRearZ],
                [sgn * legHalfX * 0.56, L.standBackH * 0.84, legRearZ * 0.26],
                [0.014 * S, 0.011 * S], matStandWood, { parent: animGroup, embed: 0.010 * S }
            );
            // Lower side tie rail
            makeStrutBetween(
                `stand_side_rail_${tag}`,
                [sgn * legHalfX * 0.88, 0.055 * S, legFrontZ - 0.03 * S],
                [sgn * legHalfX * 0.88, 0.055 * S, legRearZ + 0.02 * S],
                0.011 * S, matStandWood, { parent: animGroup, embed: 0.012 * S }
            );
            // Non-slip rubber feet resting solidly on y = 0
            for (const [fz, fTag] of [[legFrontZ - 0.02 * S, 'f'], [legRearZ, 'b']]) {
                const foot = makeMesh(`stand_foot_${tag}_${fTag}`, makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.86, 0.022 * S], [0, 0.022 * S]], 10), matRubber);
                foot.position.set(sgn * legHalfX * 0.88, 0, fz);
                animGroup.add(foot);
            }
            // Velvet-padded forward cradle arms catching the violin lower bout
            const armX = sgn * L.lowerBoutHW * 0.58;
            const arm = markNamedPart(makeMesh(`stand_cradle_arm_${tag}`, makeRoundedBox(0.028 * S, 0.026 * S, 0.115 * S, 0.008 * S, 2, 2.3), matVelvet));
            arm.position.set(armX, L.cradleY - 0.006 * S, L.cradleZ + 0.025 * S);
            const armCap = makeMesh(`stand_arm_cap_${tag}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
            armCap.position.set(armX, L.cradleY - 0.006 * S, L.cradleZ + 0.084 * S);
            animGroup.add(arm, armCap);
        }

        // Front plinth crossbar + maker nameplate + warm night stage glow bar
        const frontBar = markNamedPart(makeMesh('stand_front_crossbar', makeRoundedBox(L.standW * 0.88, 0.036 * S, 0.044 * S, 0.009 * S, 2, 2.4), matStandWood));
        frontBar.position.set(0, 0.056 * S, legFrontZ - 0.042 * S);
        animGroup.add(frontBar);

        const nameplate = makeMesh('stand_nameplate', makeRoundedBox(0.112 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        mountOnBounds(nameplate, frontBar, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('stand_nameplate_decal', nameplate, plaqueDecalMat, [0.104 * S, 0.022 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const stageGlowBar = makeMesh('stand_stage_glow', makeRoundedBox(L.standW * 0.52, 0.007 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
        stageGlowBar.position.set(0, 0.075 * S, legFrontZ - 0.036 * S);
        animGroup.add(stageGlowBar);

        // Lower cradle bridge & upper velvet backrest yoke
        const cradleBridge = makeMesh('stand_cradle_bridge', makeRoundedBox(L.standW * 0.78, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.4), matStandWood);
        cradleBridge.position.set(0, L.cradleY - 0.008 * S, L.cradleZ - 0.026 * S);
        const upperYoke = markNamedPart(makeMesh('stand_upper_yoke', makeRoundedBox(L.standW * 0.56, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.3), matStandWood));
        upperYoke.position.set(0, L.standBackH - 0.015 * S, legRearZ * 0.34);
        const yokeVelvet = makeMesh('stand_yoke_velvet', makeRoundedBox(L.standW * 0.44, 0.036 * S, 0.018 * S, 0.007 * S, 2, 2.2), matVelvet);
        yokeVelvet.position.set(0, L.standBackH - 0.015 * S, legRearZ * 0.34 + 0.016 * S);
        animGroup.add(cradleBridge, upperYoke, yokeVelvet);

        // Curved Brass Bow-Holder Hook on right (-X) side of upper yoke
        const hookPts = [
            [-L.standW * 0.24, L.standBackH - 0.015 * S, legRearZ * 0.34],
            [-L.lowerBoutHW - 0.056 * S, L.standBackH - 0.018 * S, legRearZ * 0.16],
            [-L.lowerBoutHW - 0.076 * S, L.standBackH - 0.024 * S, legRearZ * 0.02],
            [-L.lowerBoutHW - 0.072 * S, L.standBackH - 0.002 * S, legRearZ * 0.02 + 0.018 * S]
        ];
        const bowHook = markNamedPart(makeMesh('stand_bow_hook', makeTaperedTube(hookPts, 0.0055 * S, 12, 8, { profile: 'round', capEnds: true }), matBrass));
        animGroup.add(bowHook);
    } else {
        // Low-profile Carved Walnut Tabletop Velvet Cradle Plinth
        const plinthW = L.lowerBoutHW * 2.55;
        const plinthD = 0.205 * S;
        const plinthH = 0.054 * S;
        const plinth = markNamedPart(makeMesh(
            'cradle_plinth_base',
            makeRecessedPanel(plinthW, plinthH, plinthD, 0.024 * S, 0.018 * S, 0.009 * S, { upAxis: '+y' }),
            matStandWood
        ));
        plinth.position.set(0, plinthH * 0.5, 0);
        const velvetBed = makeMesh('cradle_velvet_bed', makeRoundedBox(plinthW - 0.052 * S, 0.016 * S, plinthD - 0.052 * S, 0.006 * S, 2, 2.3), matVelvet);
        velvetBed.position.set(0, plinthH - 0.014 * S, 0);
        animGroup.add(plinth, velvetBed);

        const nameplate = makeMesh('cradle_nameplate', makeRoundedBox(0.106 * S, 0.024 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        mountOnBounds(nameplate, plinth, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('cradle_nameplate_decal', nameplate, plaqueDecalMat, [0.098 * S, 0.020 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const glowAccent = makeMesh('cradle_stage_glow', makeRoundedBox(plinthW * 0.44, 0.006 * S, 0.008 * S, 0.0025 * S, 1, 2.5), matGlow, false);
        glowAccent.position.set(0, plinthH + 0.002 * S, plinthD * 0.5 - 0.014 * S);
        animGroup.add(glowAccent);

        // Twin rear brass support prongs & right-side bow cradle notch
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `cradle_support_prong_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.lowerBoutHW * 0.52, plinthH - 0.010 * S, -0.048 * S],
                [sgn * L.lowerBoutHW * 0.48, plinthH + 0.118 * S, -0.056 * S],
                0.0075 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
            );
            const pad = makeMesh(`cradle_prong_pad_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.2), matVelvet);
            pad.position.set(sgn * L.lowerBoutHW * 0.48, plinthH + 0.118 * S, -0.050 * S);
            animGroup.add(pad);
        }
        const bowNotch = makeMesh('cradle_bow_rest_post', makeRoundedBox(0.024 * S, 0.068 * S, 0.028 * S, 0.006 * S, 2, 2.3), matBrass);
        bowNotch.position.set(-plinthW * 0.44, plinthH + 0.028 * S, 0.020 * S);
        animGroup.add(bowNotch);
    }

    // ---- 5. Articulated Pernambuco Wooden Bow (Zeroed bow_pivot + bowPose offset) ----
    const bowPivot = markNamedPart(mountPivotAtLocal(
        'bow_pivot', animGroup,
        [0, L.cradleY + L.bodyH * 0.56, L.cradleZ + 0.048 * S],
        { role: 'bow_articulation', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-35, 35], y: [-45, 45], z: [-45, 45] } }
    ));

    let bowOffPos = [-L.lowerBoutHW - 0.072 * S, 0.045 * S, -0.058 * S];
    let bowOffRot = [L.tiltX * 0.45, 0.14, 0.04];
    if (bowPose === 'across_strings') {
        bowOffPos = [0.018 * S, 0.014 * S, 0.026 * S];
        bowOffRot = [L.tiltX, 0.04, 1.34];
    } else if (bowPose === 'angled_display') {
        bowOffPos = [-L.lowerBoutHW * 0.86, 0.022 * S, 0.018 * S];
        bowOffRot = [L.tiltX * 0.65, 0.18, 0.42];
    } else if (!hasDisplayStand) {
        bowOffPos = [-L.lowerBoutHW * 1.12, 0.024 * S, -0.012 * S];
        bowOffRot = [L.tiltX * 0.40, 0.16, 0.14];
    }

    const bowOffset = makeOffsetGroup(bowPivot, 'bow_pose_offset', { pos: bowOffPos, rot: bowOffRot });
    const halfBow = L.bowLen * 0.5;

    // Cambered Pernambuco Stick (curved slightly inward toward horsehair)
    const stickPts = [
        [0, -halfBow, 0.012 * S],
        [0, -halfBow * 0.45, 0.008 * S],
        [0, 0, 0.0055 * S],
        [0, halfBow * 0.52, 0.008 * S],
        [0, halfBow - 0.012 * S, 0.011 * S]
    ];
    const stickRadii = [0.0052 * S, 0.0046 * S, 0.0041 * S, 0.0036 * S, 0.0032 * S];
    const bowStick = markNamedPart(makeMesh('bow_stick', makeTaperedTube(stickPts, stickRadii, 16, 8, { profile: 'round', capEnds: true }), matBowWood));
    bowOffset.add(bowStick);

    // Ivory Swan-Head Tip
    const tipPts = [[0, 0], [0.016 * S, 0], [0.020 * S, 0.014 * S], [0.008 * S, 0.018 * S], [0, 0.012 * S]];
    const bowTip = makeMesh('bow_tip', makeBeveledExtrude(tipPts, 0.0065 * S, 0.0012 * S, { axis: 'x', bevelSegments: 1 }), matHair);
    bowTip.position.set(0, halfBow - 0.016 * S, -0.006 * S);
    bowOffset.add(bowTip);

    // Ebony Frog, Brass Ferrule, Pearl Eye, Wire Winding & Tension Screw
    const bowFrog = markNamedPart(makeMesh('bow_frog', bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.044 * S, 0.019 * S, 0.0025 * S, 1, 2.5)), matEbony));
    bowFrog.position.set(0, -halfBow + 0.056 * S, 0.002 * S);
    const bowFerrule = makeMesh('bow_ferrule', makeRoundedBox(0.012 * S, 0.011 * S, 0.012 * S, 0.002 * S, 1, 2.5), matBrass);
    bowFerrule.position.set(0, -halfBow + 0.079 * S, -0.002 * S);
    const bowEyeL = makeMesh('bow_frog_eye_l', new THREE.SphereGeometry(0.0036 * S, 6, 6), matGlow, false);
    bowEyeL.scale.set(0.35, 1, 1);
    bowEyeL.position.set(0.0055 * S, -halfBow + 0.055 * S, 0.001 * S);
    const bowEyeR = makeMesh('bow_frog_eye_r', new THREE.SphereGeometry(0.0036 * S, 6, 6), matGlow, false);
    bowEyeR.scale.set(0.35, 1, 1);
    bowEyeR.position.set(-0.0055 * S, -halfBow + 0.055 * S, 0.001 * S);
    const bowWrap = makeMesh('bow_wire_wrap', makeLatheProfile([[0, 0], [0.0062 * S, 0], [0.0062 * S, 0.042 * S], [0, 0.042 * S]], 10), matSteel);
    bowWrap.position.set(0, -halfBow + 0.088 * S, 0.011 * S);
    const bowScrew = makeMesh('bow_tension_screw', makeLatheProfile([[0, 0], [0.0062 * S, 0], [0.0065 * S, 0.022 * S], [0, 0.024 * S]], 8), matBrass);
    bowScrew.position.set(0, -halfBow - 0.018 * S, 0.012 * S);
    bowOffset.add(bowFrog, bowFerrule, bowEyeL, bowEyeR, bowWrap, bowScrew);

    // Taut White Horsehair Ribbon
    const hairLen = L.bowLen - 0.095 * S;
    const bowHair = markNamedPart(makeMesh('bow_horsehair', makeRoundedBox(0.0085 * S, hairLen, 0.0026 * S, 0.0008 * S, 1, 2.6), matHair));
    bowHair.position.set(0, 0.032 * S, -0.005 * S);
    bowOffset.add(bowHair);

    // ---- 6. Sockets & Colliders ----
    addSocket('grip', violinTilt, [0, L.bodyH + L.neckH * 0.48, 0.016 * S], [0, 0, 0], { provides: 'tool' });
    addSocket('bow_grip', bowOffset, [0, -halfBow + 0.075 * S, 0.006 * S], [0, 0, 0], { provides: 'tool' });
    addSocket('label_anchor', animGroup, [0, L.cradleY + L.bodyH + L.neckH + L.pegboxH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(violinTilt, { name: 'col_violin_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bowOffset, { name: 'col_bow_main', type: 'box', parentNode: bowPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}