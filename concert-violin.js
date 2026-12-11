// Asset: concert_violin | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted Concert Violin on velvet-padded walnut display stand with f-hole soundboard decal,
// optional Guarneri chinrest, pernambuco bow, and localized warm stage plinth lighting.

export const meta = {
    id: 'concert_violin',
    name: 'Concert Violin',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'acoustic_strings'],
    sceneTags: ['violin', 'instrument', 'music', 'stage', 'orchestra', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cremona_amber', options: ['cremona_amber', 'crimson_guarneri', 'ebony_concert'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.06 },
        hasBow: { type: 'boolean', group: 'structure', default: true },
        hasChinrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cremona Concert Violin', values: { colorway: 'cremona_amber', accentColor: '', bodyWidth: 1.0, hasBow: true, hasChinrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baroque Soloist (No Bow)', values: { colorway: 'cremona_amber', accentColor: '', bodyWidth: 0.88, hasBow: false, hasChinrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Guarneri Grand Solo', values: { colorway: 'crimson_guarneri', accentColor: '', bodyWidth: 1.14, hasBow: true, hasChinrest: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Recital Spotlight Mode', values: { colorway: 'ebony_concert', accentColor: '#FF9E2C', bodyWidth: 1.0, hasBow: true, hasChinrest: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Chamber Violin', values: { colorway: 'crimson_guarneri', accentColor: '#00E5FF', bodyWidth: 0.94, hasBow: false, hasChinrest: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_cello', 'orchestra_music_stand', 'grand_piano', 'vintage_stage_microphone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cremona_amber', 'crimson_guarneri', 'ebony_concert'], 'cremona_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.88, 1.14, 1.0);
    const hasBow = options.hasBow !== undefined ? Boolean(options.hasBow) : true;
    const hasChinrest = options.hasChinrest !== undefined ? Boolean(options.hasChinrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasBow, hasChinrest, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cremona_amber: { top: '#C8762E', back: '#9A4C1B', neck: '#D9A76A', ebony: '#242226', brass: '#D4A24C', steel: '#C8D2DC', stand: '#5C3A21', velvet: '#7D2232', bowWood: '#7F321E', glow: '#FF9E2C' },
        crimson_guarneri: { top: '#A83226', back: '#741F1A', neck: '#D49E62', ebony: '#1E1D22', brass: '#DFB15A', steel: '#CFD8E2', stand: '#4B2E1E', velvet: '#263D5C', bowWood: '#6B2418', glow: '#FFB347' },
        ebony_concert: { top: '#323640', back: '#242730', neck: '#8C623E', ebony: '#181A20', brass: '#D6A854', steel: '#DCE4EC', stand: '#2B2F38', velvet: '#8C263B', bowWood: '#3E2B24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cremona_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tiltRad = 0.14;
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    const bodyH = 0.42 * S;
    const plinthH = 0.048 * S;
    const ribDepth = 0.042 * S;
    const plateThick = 0.012 * S;
    const archH = 0.011 * S;
    const bodyHalfD = ribDepth * 0.5 + plateThick + archH;

    const L = strictLayout({
        S, bodyWidth, tiltRad, cosT, sinT,
        bodyH,
        lowerHalfW: 0.132 * bodyWidth * S,
        upperHalfW: 0.106 * bodyWidth * S,
        waistHalfW: 0.068 * bodyWidth * S,
        ribDepth, plateThick, archH, bodyHalfD,
        neckLen: 0.175 * S,
        pegboxLen: 0.088 * S,
        fingerboardLen: 0.295 * S,
        plinthH,
        plinthW: Math.max(0.30 * S, (0.132 * bodyWidth * 2 + 0.12) * S),
        plinthD: 0.27 * S,
        violinCenterY: plinthH + 0.058 * S + (bodyH * 0.5) * cosT,
        violinCenterZ: 0.024 * S,
        neckYokeLocalY: bodyH * 0.5 + 0.145 * S,
        rPeg: 0.0062 * S,
        rScroll: 0.014 * S,
        rString: 0.0014 * S,
        rBowStick: 0.0052 * S,
        hasBow: hasBow ? 1 : 0,
        hasChinrest: hasChinrest ? 1 : 0
    });

    const matTop = makeMat('mat_violin_top', 'wood_natural', {
        color: pal.top, roughness: 0.34, metalness: 0.04, clearcoat: 0.48, clearcoatRoughness: 0.18,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matBack = makeMat('mat_violin_back', 'wood_natural', {
        color: pal.back, roughness: 0.38, metalness: 0.04, clearcoat: 0.42, clearcoatRoughness: 0.22
    });
    const matNeck = makeMat('mat_violin_neck', 'wood_natural', {
        color: pal.neck, roughness: 0.68, metalness: 0.02
    });
    const matEbony = makeMat('mat_violin_ebony', 'secondary_trim', {
        color: pal.ebony, roughness: 0.44, metalness: 0.06
    });
    const matBrass = makeMat('mat_violin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_violin_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStandWood = makeMat('mat_stand_wood', 'primary_surface', {
        color: pal.stand, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBowWood = makeMat('mat_bow_wood', 'wood_natural', {
        color: pal.bowWood, roughness: 0.46, metalness: 0.04
    });
    const matBowHair = makeMat('mat_bow_hair', 'cloth_accent', {
        color: '#F4ECDA', roughness: 0.84, metalness: 0.01
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const fHoleDecalMat = makeCanvasDecal('decal_violin_fholes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Subtle vertical spruce wood grain striations
        ctx.strokeStyle = 'rgba(55, 22, 8, 0.14)';
        ctx.lineWidth = 2;
        for (let i = 1; i < 24; i++) {
            const gx = (w / 24) * i;
            ctx.beginPath();
            ctx.moveTo(gx, h * 0.04);
            ctx.lineTo(gx, h * 0.96);
            ctx.stroke();
        }
        // Subtle luthier parchment label visible inside left f-hole cavity
        ctx.fillStyle = 'rgba(232, 212, 172, 0.42)';
        ctx.fillRect(w * 0.24, h * 0.45, w * 0.16, h * 0.11);
        ctx.strokeStyle = 'rgba(60, 32, 14, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(w * 0.25, h * 0.46, w * 0.14, h * 0.09);

        // Draw symmetric left & right f-holes
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.translate(w * 0.5 + sgn * w * 0.245, h * 0.51);
            ctx.scale(sgn, 1);
            // Outer recessed rim highlight
            ctx.strokeStyle = 'rgba(245, 198, 128, 0.38)';
            ctx.lineWidth = 22;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-w * 0.036, -h * 0.19);
            ctx.bezierCurveTo(-w * 0.070, -h * 0.10, w * 0.068, h * 0.08, w * 0.030, h * 0.20);
            ctx.stroke();
            // Deep acoustic cavity slit
            ctx.strokeStyle = '#170B06';
            ctx.lineWidth = 15;
            ctx.beginPath();
            ctx.moveTo(-w * 0.036, -h * 0.19);
            ctx.bezierCurveTo(-w * 0.070, -h * 0.10, w * 0.068, h * 0.08, w * 0.030, h * 0.20);
            ctx.stroke();
            // Upper & lower circular eyes
            ctx.fillStyle = '#170B06';
            ctx.beginPath();
            ctx.arc(-w * 0.022, -h * 0.195, w * 0.024, 0, Math.PI * 2);
            ctx.arc(w * 0.014, h * 0.205, w * 0.031, 0, Math.PI * 2);
            ctx.fill();
            // Center f-hole cross-nicks
            ctx.strokeStyle = '#170B06';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(-w * 0.036, 0);
            ctx.lineTo(w * 0.028, -h * 0.012);
            ctx.stroke();
            ctx.restore();
        }
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.02, transparent: true, alphaTest: 0.05 });

    const plaqueDecalMat = makeCanvasDecal('decal_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A1E12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2D08B';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CREMONA CONCERT', w * 0.5, h * 0.40, w - 56);
        ctx.font = '600 26px Georgia, serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('SOLOIST 4/4', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cremona_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_violin_top) matByName.mat_violin_top.color.set(p.top);
        if (matByName.mat_violin_back) matByName.mat_violin_back.color.set(p.back);
        if (matByName.mat_violin_neck) matByName.mat_violin_neck.color.set(p.neck);
        if (matByName.mat_violin_ebony) matByName.mat_violin_ebony.color.set(p.ebony);
        if (matByName.mat_violin_brass) matByName.mat_violin_brass.color.set(p.brass);
        if (matByName.mat_violin_steel) matByName.mat_violin_steel.color.set(p.steel);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.stand);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.bowWood);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.14);
            setNightEmissive(matByName.mat_stage_glow, g, 1.55);
        }
    });

    // ---- 1. Violin Figure-8 Profile Points ----
    const halfRight = [
        [0.000, -0.500],
        [0.440, -0.494],
        [0.780, -0.448],
        [0.965, -0.355],
        [1.000, -0.245],
        [0.925, -0.140],
        [0.775, -0.088], // Lower C-bout corner flare
        [0.640, -0.072],
        [0.545, -0.018],
        [0.515, 0.032],  // C-bout waist pinch
        [0.575, 0.090],
        [0.715, 0.128],  // Upper C-bout corner flare
        [0.665, 0.150],
        [0.790, 0.215],
        [0.805, 0.310],  // Upper bout crest
        [0.725, 0.405],
        [0.510, 0.472],
        [0.240, 0.496],
        [0.000, 0.500]
    ];
    const makeBodyOutline = (scaleX, scaleY) => {
        const pts = [];
        for (let i = 0; i < halfRight.length; i++) {
            pts.push([halfRight[i][0] * L.lowerHalfW * scaleX, halfRight[i][1] * L.bodyH * scaleY]);
        }
        for (let i = halfRight.length - 2; i >= 1; i--) {
            pts.push([-halfRight[i][0] * L.lowerHalfW * scaleX, halfRight[i][1] * L.bodyH * scaleY]);
        }
        return pts;
    };

    const bodyPts = makeBodyOutline(1.0, 1.0);
    const ribPts = makeBodyOutline(0.955, 0.972);
    const archPts = makeBodyOutline(0.82, 0.86);

    // ---- 2. Violin Assembly (Tilted Gracefully in Stand) ----
    const violinGroup = markNamedPart(makeGroup('violin_assembly'));
    violinGroup.position.set(0, L.violinCenterY, L.violinCenterZ);
    violinGroup.rotation.set(-L.tiltRad, 0, 0);
    animGroup.add(violinGroup);

    const ribsMesh = markNamedPart(makeMesh('violin_ribs', makeBeveledExtrude(ribPts, L.ribDepth, 0.002 * S, { axis: 'z', bevelSegments: 2 }), matBack));
    violinGroup.add(ribsMesh);

    const topPlateGeo = makeBeveledExtrude(bodyPts, L.plateThick, 0.004 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
    const topPlate = markNamedPart(makeMesh('violin_top_plate', topPlateGeo, matTop));
    topPlate.position.set(0, 0, L.ribDepth * 0.5 + L.plateThick * 0.35);
    violinGroup.add(topPlate);

    const topArchGeo = makeBeveledExtrude(archPts, L.archH, 0.006 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true });
    const topArch = markNamedPart(makeMesh('violin_top_arch', topArchGeo, matTop));
    topArch.position.set(0, 0, L.ribDepth * 0.5 + L.plateThick * 0.72 + L.archH * 0.35);
    violinGroup.add(topArch);

    mountSurfaceDecal('violin_fhole_decal', topArch, fHoleDecalMat, [L.lowerHalfW * 1.48, L.bodyH * 0.68], {
        face: '+z', surfaceOffset: 0.0042, offsetUV: [0, -0.012 * S], conformToSurface: 'auto', parent: violinGroup
    });

    const backPlate = markNamedPart(makeMesh('violin_back_plate', topPlateGeo, matBack));
    backPlate.position.set(0, 0, -(L.ribDepth * 0.5 + L.plateThick * 0.35));
    const backArch = markNamedPart(makeMesh('violin_back_arch', topArchGeo, matBack));
    backArch.position.set(0, 0, -(L.ribDepth * 0.5 + L.plateThick * 0.72 + L.archH * 0.35));
    violinGroup.add(backPlate, backArch);
    topPlateGeo.dispose(); topArchGeo.dispose();

    const frontZ = L.ribDepth * 0.5 + L.plateThick * 0.72 + L.archH * 0.85;
    const bodyTopY = L.bodyH * 0.5;
    const bodyBotY = -L.bodyH * 0.5;
    const nutY = bodyTopY + L.neckLen;

    // Neck & Heel
    const neckMesh = markNamedPart(makeMesh('violin_neck', makeRoundedBox(0.030 * S, L.neckLen + 0.028 * S, 0.024 * S, 0.008 * S, 2, 2.3), matNeck));
    neckMesh.position.set(0, bodyTopY + L.neckLen * 0.5 - 0.008 * S, 0.004 * S);
    const neckHeel = makeMesh('violin_neck_heel', makeRoundedBox(0.034 * S, 0.042 * S, L.ribDepth * 0.86, 0.008 * S, 2, 2.4), matNeck);
    neckHeel.position.set(0, bodyTopY - 0.006 * S, -0.006 * S);
    violinGroup.add(neckMesh, neckHeel);

    // Tapered Ebony Fingerboard & Nut
    const fbTopY = nutY;
    const fbBotY = fbTopY - L.fingerboardLen;
    const fbPts = [
        [-0.0155 * S, fbTopY], [0.0155 * S, fbTopY],
        [0.026 * S, fbBotY], [-0.026 * S, fbBotY]
    ];
    const fingerboard = markNamedPart(makeMesh('violin_fingerboard', makeBeveledExtrude(fbPts, 0.011 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }), matEbony));
    fingerboard.position.set(0, 0, frontZ + 0.002 * S);
    const nutMesh = makeMesh('violin_nut', makeRoundedBox(0.033 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.5), matEbony);
    nutMesh.position.set(0, nutY + 0.002 * S, frontZ + 0.005 * S);
    violinGroup.add(fingerboard, nutMesh);

    // Recessed Pegbox, 4 Turned Tuning Pegs & Spiral Scroll
    const pegboxGroup = makeGroup('violin_pegbox_group');
    pegboxGroup.position.set(0, nutY, 0.008 * S);
    pegboxGroup.rotation.set(-0.20, 0, 0);
    violinGroup.add(pegboxGroup);

    const pegboxMesh = markNamedPart(makeMesh('violin_pegbox', makeRecessedPanel(0.032 * S, L.pegboxLen, 0.028 * S, 0.006 * S, 0.018 * S, 0.003 * S, { upAxis: '+z' }), matNeck));
    pegboxMesh.position.set(0, L.pegboxLen * 0.5, 0);
    pegboxGroup.add(pegboxMesh);

    const pegShaftGeo = makeLatheProfile([[0, 0], [L.rPeg * 0.62, 0], [L.rPeg * 0.78, 0.052 * S], [L.rPeg * 1.15, 0.060 * S], [0, 0.062 * S]], 10);
    const pegHeadGeo = makeRoundedBox(0.014 * S, 0.024 * S, 0.009 * S, 0.0035 * S, 2, 2.3);
    const pegDefs = [
        { tag: 'l1', sgn: 1, y: L.pegboxLen * 0.24 },
        { tag: 'r1', sgn: -1, y: L.pegboxLen * 0.42 },
        { tag: 'l2', sgn: 1, y: L.pegboxLen * 0.62 },
        { tag: 'r2', sgn: -1, y: L.pegboxLen * 0.80 }
    ];
    for (const p of pegDefs) {
        const pegShaft = makeMesh(`violin_peg_shaft_${p.tag}`, pegShaftGeo, matEbony);
        pegShaft.position.set(-p.sgn * 0.012 * S, p.y, 0);
        pegShaft.rotation.z = p.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const pegHead = makeMesh(`violin_peg_head_${p.tag}`, pegHeadGeo, matEbony);
        pegHead.position.set(p.sgn * 0.056 * S, p.y, 0);
        pegboxGroup.add(pegShaft, pegHead);
    }
    pegShaftGeo.dispose(); pegHeadGeo.dispose();

    // Spiral Scroll Volute + Side Eye Bosses
    const scrollPts = [];
    const scrollRadii = [];
    for (let i = 0; i <= 18; i++) {
        const u = i / 18;
        const ang = -Math.PI * 0.45 + u * Math.PI * 3.15;
        const rSpiral = (0.028 - u * 0.021) * S;
        scrollPts.push([0, L.pegboxLen + 0.022 * S + Math.sin(ang) * rSpiral, -0.006 * S + Math.cos(ang) * rSpiral]);
        scrollRadii.push(L.rScroll * (1.0 - u * 0.52));
    }
    const scrollVolute = markNamedPart(makeMesh('violin_scroll', makeTaperedTube(scrollPts, scrollRadii, 20, 10), matNeck));
    pegboxGroup.add(scrollVolute);

    const scrollEyeGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.011 * S, 0.010 * S], [0.006 * S, 0.014 * S], [0, 0.014 * S]], 10);
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`violin_scroll_eye_${sgn > 0 ? 'l' : 'r'}`, scrollEyeGeo, matNeck);
        eye.position.set(sgn * 0.011 * S, L.pegboxLen + 0.024 * S, -0.006 * S);
        eye.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pegboxGroup.add(eye);
    }
    scrollEyeGeo.dispose();

    // Carved Maple Bridge
    const bridgeY = -0.022 * S;
    const bridgeH = 0.036 * S;
    const bridgePts = [
        [-0.028 * S, 0], [-0.014 * S, 0], [-0.012 * S, 0.008 * S], [0.012 * S, 0.008 * S],
        [0.014 * S, 0], [0.028 * S, 0], [0.031 * S, bridgeH * 0.78], [0.018 * S, bridgeH],
        [-0.018 * S, bridgeH], [-0.031 * S, bridgeH * 0.78]
    ];
    const bridgeMesh = markNamedPart(makeMesh('violin_bridge', makeBeveledExtrude(bridgePts, 0.007 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }), matNeck));
    bridgeMesh.position.set(0, bridgeY, frontZ + 0.016 * S);
    bridgeMesh.rotation.x = Math.PI * 0.5;
    violinGroup.add(bridgeMesh);

    // Ebony Tailpiece, Saddle, Endbutton & 4 Brass Fine Tuners
    const tpBotY = bodyBotY + 0.018 * S;
    const tpTopY = bridgeY - 0.048 * S;
    const tpPts = [
        [-0.013 * S, tpBotY], [0.013 * S, tpBotY],
        [0.027 * S, tpTopY], [-0.027 * S, tpTopY]
    ];
    const tailpiece = markNamedPart(makeMesh('violin_tailpiece', makeBeveledExtrude(tpPts, 0.010 * S, 0.0022 * S, { axis: 'z', bevelSegments: 2 }), matEbony));
    tailpiece.position.set(0, 0, frontZ + 0.012 * S);
    const saddleMesh = makeMesh('violin_saddle', makeRoundedBox(0.038 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5), matEbony);
    saddleMesh.position.set(0, bodyBotY + 0.006 * S, frontZ - 0.004 * S);
    const endBtnGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.012 * S, 0.010 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const endButton = makeMesh('violin_endbutton', endBtnGeo, matEbony);
    endButton.position.set(0, bodyBotY + 0.004 * S, 0);
    endButton.rotation.x = Math.PI;
    violinGroup.add(tailpiece, saddleMesh, endButton);
    endBtnGeo.dispose();

    // Tailgut Anchor & 4 Brass Fine Tuners + 4 Gleaming Metallic Strings
    makeStrutBetween('violin_tailgut_l', [-0.009 * S, tpBotY + 0.004 * S, frontZ + 0.010 * S], [-0.006 * S, bodyBotY + 0.002 * S, 0.004 * S], 0.0024 * S, matEbony, { parent: violinGroup });
    makeStrutBetween('violin_tailgut_r', [0.009 * S, tpBotY + 0.004 * S, frontZ + 0.010 * S], [0.006 * S, bodyBotY + 0.002 * S, 0.004 * S], 0.0024 * S, matEbony, { parent: violinGroup });

    const tunerGeo = makeLatheProfile([[0, 0], [0.0035 * S, 0], [0.0035 * S, 0.008 * S], [0.0052 * S, 0.011 * S], [0, 0.012 * S]], 8);
    const bridgeCrestZ = frontZ + 0.016 * S + bridgeH - 0.002 * S;
    const nutCrestZ = frontZ + 0.012 * S;
    for (let i = 0; i < 4; i++) {
        const u = (i - 1.5) / 1.5;
        const xTp = u * 0.018 * S;
        const xBr = u * 0.019 * S;
        const xNut = u * 0.011 * S;
        const tuner = makeMesh(`violin_fine_tuner_${i + 1}`, tunerGeo, matBrass);
        tuner.position.set(xTp, tpTopY - 0.014 * S, frontZ + 0.015 * S);
        tuner.rotation.x = Math.PI * 0.5;
        violinGroup.add(tuner);
        makeStrutBetween(`violin_string_tail_${i + 1}`, [xTp, tpTopY - 0.006 * S, frontZ + 0.017 * S], [xBr, bridgeY, bridgeCrestZ], L.rString, matSteel, { parent: violinGroup, radialSeg: 6, embed: 0.002 * S });
        makeStrutBetween(`violin_string_neck_${i + 1}`, [xBr, bridgeY, bridgeCrestZ], [xNut, nutY + 0.002 * S, nutCrestZ], L.rString, matSteel, { parent: violinGroup, radialSeg: 6, embed: 0.002 * S });
    }
    tunerGeo.dispose();

    // Optional Asymmetrical Guarneri Ebony Chinrest + Twin Brass Clamp Barrels
    if (hasChinrest) {
        const crX = L.lowerHalfW * 0.48;
        const crY = bodyBotY + 0.056 * S;
        const crPts = [
            [-0.048 * S, -0.026 * S], [0.036 * S, -0.032 * S],
            [0.058 * S, 0.002 * S], [0.044 * S, 0.034 * S],
            [-0.024 * S, 0.038 * S], [-0.054 * S, 0.010 * S]
        ];
        const chinCup = markNamedPart(makeMesh('violin_chinrest_cup', makeBeveledExtrude(crPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true }), matEbony));
        chinCup.position.set(crX, crY, frontZ + 0.012 * S);
        const chinRim = makeMesh('violin_chinrest_rim', makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.3), matEbony);
        chinRim.position.set(crX + 0.010 * S, crY - 0.024 * S, frontZ + 0.020 * S);
        const clampBack = makeMesh('violin_chinrest_clamp_back', makeRoundedBox(0.054 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5), matEbony);
        clampBack.position.set(crX + 0.016 * S, bodyBotY + 0.010 * S, -L.ribDepth * 0.5 - L.plateThick * 0.7);
        violinGroup.add(chinCup, chinRim, clampBack);

        for (const cx of [-0.014 * S, 0.014 * S]) {
            makeStrutBetween(`violin_chinrest_barrel_${cx > 0 ? 'l' : 'r'}`,
                [crX + 0.016 * S + cx, bodyBotY + 0.012 * S, -L.ribDepth * 0.5 - L.plateThick * 0.6],
                [crX + 0.016 * S + cx, bodyBotY + 0.026 * S, frontZ + 0.012 * S],
                0.0042 * S, matBrass, { parent: violinGroup, embed: 0.004 * S });
        }
    }

    // ---- 3. Velvet-Padded Concert Display Stand ----
    const plinthBase = markNamedPart(makeMesh('stand_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.5)), matStandWood));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    const plinthVelvet = makeMesh('stand_plinth_velvet', makeRoundedBox(L.plinthW - 0.036 * S, 0.010 * S, L.plinthD - 0.036 * S, 0.004 * S, 1, 2.6), matVelvet);
    plinthVelvet.position.set(0, L.plinthH + 0.003 * S, 0);
    const stageLedStrip = makeMesh('stand_stage_led_strip', makeRoundedBox(L.plinthW * 0.66, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.6), matGlow, false);
    stageLedStrip.position.set(0, L.plinthH + 0.004 * S, L.plinthD * 0.5 - 0.024 * S);
    animGroup.add(plinthBase, plinthVelvet, stageLedStrip);

    // Front Brass Maker's Plaque & Rear Service Panel
    const plaqueFrame = markNamedPart(makeMesh('stand_front_plaque', makeRoundedBox(0.118 * S, 0.034 * S, 0.008 * S, 0.002 * S, 1, 2.5), matBrass));
    mountOnBounds(plaqueFrame, plinthBase, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('stand_plaque_decal', plaqueFrame, plaqueDecalMat, [0.106 * S, 0.026 * S], { face: '+z', surfaceOffset: 0.0035, parent: animGroup });

    const rearServicePlate = makeMesh('stand_rear_service_plate', makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.66, 0.010 * S, 0.006 * S, 0.005 * S, 0.002 * S), matBrass);
    rearServicePlate.rotation.y = Math.PI;
    rearServicePlate.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.002 * S);
    animGroup.add(rearServicePlate);

    // Exact World-Space Contact Coordinates for Stand Cradles & Neck Yoke
    const botWorldY = L.violinCenterY - (L.bodyH * 0.5) * L.cosT;
    const botWorldZ = L.violinCenterZ + (L.bodyH * 0.5) * L.sinT;
    const yokeWorldY = L.violinCenterY + L.neckYokeLocalY * L.cosT - 0.012 * S * L.sinT;
    const yokeWorldZ = L.violinCenterZ - L.neckYokeLocalY * L.sinT - 0.012 * S * L.cosT;
    const spineBotZ = -L.plinthD * 0.28;
    const spineTopZ = yokeWorldZ - 0.044 * S;

    const spinePost = markNamedPart(makeStrutBetween('stand_spine_post', [0, L.plinthH * 0.5, spineBotZ], [0, yokeWorldY + 0.014 * S, spineTopZ], [0.018 * S, 0.014 * S], matStandWood, { parent: animGroup, embed: 0.012 * S }));
    const rearBrace = makeStrutBetween('stand_rear_brace', [0, L.plinthH * 0.5, -L.plinthD * 0.42], [0, L.violinCenterY * 0.85, (spineBotZ + spineTopZ) * 0.5], 0.011 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

    // Lower Velvet-Padded Cradle Arms
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * L.lowerHalfW * 0.54;
        const cradleY = botWorldY + 0.004 * S;
        const cradleZ = botWorldZ + 0.006 * S;
        makeStrutBetween(`stand_cradle_arm_${tag}`, [0, L.plinthH + 0.022 * S, spineBotZ + 0.010 * S], [armX, cradleY - 0.010 * S, cradleZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        const pad = makeMesh(`stand_cradle_pad_${tag}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.3), matVelvet);
        pad.position.set(armX, cradleY, cradleZ);
        const lip = makeMesh(`stand_cradle_lip_${tag}`, makeRoundedBox(0.030 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.3), matVelvet);
        lip.position.set(armX, cradleY + 0.012 * S, cradleZ + 0.030 * S);
        animGroup.add(pad, lip);
    }

    // Upper Neck Yoke Forks (Velvet-Lined)
    makeStrutBetween('stand_neck_yoke_stem', [0, yokeWorldY, spineTopZ], [0, yokeWorldY, yokeWorldZ - 0.008 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    for (const sgn of [-1, 1]) {
        const fork = makeMesh(`stand_neck_yoke_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.013 * S, 0.022 * S, 0.044 * S, 0.005 * S, 2, 2.4), matVelvet);
        fork.position.set(sgn * 0.022 * S, yokeWorldY, yokeWorldZ + 0.008 * S);
        animGroup.add(fork);
    }

    // ---- 4. Optional Pernambuco Violin Bow & Stand Holder ----
    const bowX = -(L.lowerHalfW + 0.064 * S);
    const bowBotZ = 0.024 * S;
    const bowTopZ = spineTopZ + 0.024 * S;
    if (hasBow) {
        // Upper brass bow hook + lower plinth bow cup (zero floating!)
        makeStrutBetween('stand_bow_hook_arm', [0, yokeWorldY - 0.036 * S, spineTopZ], [bowX, yokeWorldY - 0.036 * S, bowTopZ], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        const hookRing = makeMesh('stand_bow_hook_ring', makeRoundedBox(0.024 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5), matVelvet);
        hookRing.position.set(bowX, yokeWorldY - 0.036 * S, bowTopZ);
        const bowCup = makeMesh('stand_bow_cup', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.026 * S], [0.018 * S, 0.026 * S], [0.016 * S, 0.006 * S], [0, 0.006 * S]], 12), matBrass);
        bowCup.position.set(bowX, L.plinthH - 0.004 * S, bowBotZ);
        animGroup.add(hookRing, bowCup);

        const bowLen = 0.66 * S;
        const bowGroup = markNamedPart(makeGroup('violin_bow_assembly'));
        const bowTiltX = Math.atan2(bowTopZ - bowBotZ, yokeWorldY - 0.036 * S - (L.plinthH + 0.014 * S));
        bowGroup.position.set(bowX, L.plinthH + 0.014 * S, bowBotZ);
        bowGroup.rotation.set(bowTiltX, 0, 0);
        animGroup.add(bowGroup);

        // Pernambuco stick with authentic subtle camber curve
        const bowPts = [
            [0, 0.014 * S, 0],
            [0, bowLen * 0.25, -0.004 * S],
            [0, bowLen * 0.55, -0.008 * S],
            [0, bowLen * 0.85, -0.004 * S],
            [0, bowLen, 0.002 * S]
        ];
        const bowStick = markNamedPart(makeMesh('bow_stick', makeTaperedTube(bowPts, [L.rBowStick, L.rBowStick * 0.92, L.rBowStick * 0.82, L.rBowStick * 0.68, L.rBowStick * 0.58], 16, 8), matBowWood));
        const bowTip = makeMesh('bow_tip', makeRoundedBox(0.009 * S, 0.020 * S, 0.022 * S, 0.003 * S, 1, 2.4), matBowWood);
        bowTip.position.set(0, bowLen - 0.006 * S, 0.011 * S);
        const bowFrog = markNamedPart(makeMesh('bow_frog', makeRoundedBox(0.012 * S, 0.044 * S, 0.024 * S, 0.0035 * S, 2, 2.4), matEbony));
        bowFrog.position.set(0, 0.042 * S, 0.012 * S);
        const bowFrogEye = makeMesh('bow_frog_eye', makeLatheProfile([[0, 0], [0.004 * S, 0], [0.004 * S, 0.014 * S], [0, 0.014 * S]], 8), matSteel);
        bowFrogEye.position.set(-0.007 * S, 0.042 * S, 0.014 * S);
        bowFrogEye.rotation.z = -Math.PI * 0.5;
        const bowScrew = makeMesh('bow_adjuster_screw', makeLatheProfile([[0, 0], [0.006 * S, 0], [0.0065 * S, 0.016 * S], [0, 0.018 * S]], 8), matBrass);
        bowScrew.position.set(0, 0, 0);
        const bowGrip = makeMesh('bow_leather_grip', makeRoundedBox(0.013 * S, 0.056 * S, 0.013 * S, 0.005 * S, 2, 2.4), matEbony);
        bowGrip.position.set(0, 0.105 * S, -0.001 * S);
        bowGroup.add(bowStick, bowTip, bowFrog, bowFrogEye, bowScrew, bowGrip);

        // Taut Cream Horsehair Ribbon
        makeStrutBetween('bow_horsehair', [0, 0.062 * S, 0.019 * S], [0, bowLen - 0.012 * S, 0.019 * S], 0.0032 * S, matBowHair, { parent: bowGroup, radialSeg: 6, embed: 0.004 * S });
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('bow_slot', animGroup, [bowX, yokeWorldY - 0.036 * S, bowTopZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('stage_mount', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider([plinthBase, spinePost, rearBrace], { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(violinGroup, { name: 'col_violin_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}