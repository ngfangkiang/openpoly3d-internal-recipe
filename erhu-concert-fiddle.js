// Asset: erhu_concert_fiddle | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Chinese hexagonal concert Erhu with python-skin resonator, openwork sound window, articulated pegs & bamboo bow, and optional carved display stand.

export const meta = {
    id: 'erhu_concert_fiddle',
    name: 'Concert Erhu Fiddle',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_showcase', 'articulated_bow', 'tuning_pegs'],
    sceneTags: ['erhu', 'instrument', 'music_stage', 'chinese', 'wood', 'concert', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_gold', options: ['rosewood_gold', 'ebony_jade', 'sandalwood_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.88, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        bowPose: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rosewood Concert Erhu', values: { colorway: 'rosewood_gold', accentColor: '', neckLength: 0.78, hasDisplayStand: true, bowPose: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standalone Travel Erhu', values: { colorway: 'sandalwood_crimson', accentColor: '', neckLength: 0.68, hasDisplayStand: false, bowPose: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Ebony Showcase', values: { colorway: 'ebony_jade', accentColor: '', neckLength: 0.88, hasDisplayStand: true, bowPose: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Stage Recital', values: { colorway: 'rosewood_gold', accentColor: '#FF9E2C', neckLength: 0.78, hasDisplayStand: true, bowPose: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Performance Playing Pose', values: { colorway: 'ebony_jade', accentColor: '#00E5FF', neckLength: 0.83, hasDisplayStand: false, bowPose: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['guzheng_concert_zither', 'pipa_imperial_lute', 'chinese_opera_drum_stand', 'wooden_music_sheet_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_gold', 'ebony_jade', 'sandalwood_crimson'], 'rosewood_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.68, 0.88, 0.78);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const bowPose = clamp(options.bowPose, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hasDisplayStand, bowPose, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rosewood_gold: { wood: '#6B2A22', woodDark: '#421712', stand: '#52211A', brass: '#D4A24C', cloth: '#B82936', jade: '#F2E7D3', bamboo: '#C9A26B', glow: '#FF9E2C' },
        ebony_jade: { wood: '#28272B', woodDark: '#17161A', stand: '#232227', brass: '#C7CFD8', cloth: '#1F5C4E', jade: '#52B788', bamboo: '#B99764', glow: '#4DE8B2' },
        sandalwood_crimson: { wood: '#8E4B28', woodDark: '#5C2E16', stand: '#6E391D', brass: '#DFB158', cloth: '#9E1F2A', jade: '#FFF3DC', bamboo: '#D4B07A', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standRaiseY = hasDisplayStand ? 0.088 * S : 0.0;
    const rDrum = 0.068 * S;
    const rDrumFlat = rDrum * Math.cos(Math.PI / 6);
    const qintuoH = 0.028 * S;
    const padH = 0.008 * S;
    const drumCenterY = standRaiseY + padH + qintuoH + rDrumFlat - 0.007 * S;
    const neckTotalH = neckLength * S;
    const neckTopY = standRaiseY + padH + qintuoH + neckTotalH;

    const L = strictLayout({
        S,
        hasDisplayStand: hasDisplayStand ? 1 : 0,
        standRaiseY,
        rDrum,
        rDrumFlat,
        drumLen: 0.138 * S,
        drumHalfLen: 0.069 * S,
        qintuoW: 0.132 * S,
        qintuoH,
        qintuoD: 0.148 * S,
        padH,
        drumCenterY,
        neckTotalH,
        neckTopY,
        rNeckBot: 0.0135 * S,
        rNeckTop: 0.0108 * S,
        qianjinY: drumCenterY + (neckTopY - drumCenterY) * 0.64,
        pegUpperY: neckTopY - 0.068 * S,
        pegLowerY: neckTopY - 0.145 * S,
        pegLen: 0.155 * S,
        rPegBase: 0.0085 * S,
        rPegTip: 0.0052 * S,
        bowLen: 0.64 * S,
        rBow: 0.0046 * S,
        standW: 0.28 * S,
        standD: 0.24 * S,
        standBaseH: 0.036 * S
    });

    const matWood = makeMat('mat_erhu_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.52, metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_erhu_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.64, metalness: 0.02
    });
    const matStand = makeMat('mat_erhu_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.60, metalness: 0.03
    });
    const matBamboo = makeMat('mat_erhu_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.58, metalness: 0.02
    });
    const matBrass = makeMat('mat_erhu_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matString = makeMat('mat_erhu_string', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_erhu_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matJade = makeMat('mat_erhu_jade', 'secondary_trim', {
        color: pal.jade, roughness: 0.14, metalness: 0.10, surfaceFinish: 'glossy'
    });
    const matHorsehair = makeMat('mat_erhu_horsehair', 'cloth_accent', {
        color: '#F5EFE2', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkinBase = makeMat('mat_erhu_skin_base', 'organic_skin', {
        color: '#DFCFAF', roughness: 0.72, metalness: 0.02, microKind: 'scales'
    });
    const matChamber = makeMat('mat_erhu_chamber', 'stone_mineral', {
        color: '#1A1210', roughness: 0.92, metalness: 0.02
    });
    const matGlow = makeMat('mat_erhu_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalPython = makeCanvasDecal('mat_erhu_python_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.beginPath();
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.clip();

        const bg = ctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
        bg.addColorStop(0, '#EFE3C8');
        bg.addColorStop(0.75, '#D7C19A');
        bg.addColorStop(1, '#AE9268');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const stepX = 34, stepY = 26;
        for (let row = -1; row < h / stepY + 2; row++) {
            for (let col = -1; col < w / stepX + 2; col++) {
                const ox = col * stepX + (row % 2 === 0 ? 0 : stepX * 0.5);
                const oy = row * stepY;
                const dist = Math.hypot((ox - cx) / rad, (oy - cy) / rad);
                const darkPatch = (Math.sin(col * 0.9 + row * 0.5) * Math.cos(row * 0.7 - col * 0.4)) > 0.18;
                ctx.beginPath();
                ctx.moveTo(ox, oy - stepY * 0.56);
                ctx.lineTo(ox + stepX * 0.52, oy);
                ctx.lineTo(ox, oy + stepY * 0.56);
                ctx.lineTo(ox - stepX * 0.52, oy);
                ctx.closePath();
                ctx.fillStyle = darkPatch ? (dist > 0.7 ? '#3B2818' : '#533822') : (dist > 0.75 ? '#C2AA80' : '#E5D5B2');
                ctx.fill();
                ctx.strokeStyle = 'rgba(65,42,24,0.45)';
                ctx.lineWidth = 2.2;
                ctx.stroke();
            }
        }
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.70, metalness: 0.02, transparent: true, alphaTest: 0.25 });

    const decalPlaque = makeCanvasDecal('mat_erhu_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1B12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#F2D082';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERHU · CONCERT', w * 0.5, h * 0.52, w - 70);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_erhu_wood) matByName.mat_erhu_wood.color.set(p.wood);
        if (matByName.mat_erhu_wood_dark) matByName.mat_erhu_wood_dark.color.set(p.woodDark);
        if (matByName.mat_erhu_stand) matByName.mat_erhu_stand.color.set(p.stand);
        if (matByName.mat_erhu_brass) matByName.mat_erhu_brass.color.set(p.brass);
        if (matByName.mat_erhu_cloth) matByName.mat_erhu_cloth.color.set(p.cloth);
        if (matByName.mat_erhu_jade) matByName.mat_erhu_jade.color.set(p.jade);
        if (matByName.mat_erhu_bamboo) matByName.mat_erhu_bamboo.color.set(p.bamboo);
        if (matByName.mat_erhu_glow) {
            matByName.mat_erhu_glow.color.set(g);
            setDayEmissive(matByName.mat_erhu_glow, g, 0.18);
            setNightEmissive(matByName.mat_erhu_glow, g, 1.45);
        }
    });

    const makeHexPoints = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    // 1. Hexagonal Soundbox (Qintong)
    const drumOuterPts = makeHexPoints(L.rDrum);
    const drumInnerPts = makeHexPoints(L.rDrum * 0.84);
    const drumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(drumOuterPts, L.drumLen, 0.006 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const drumMesh = markNamedPart(makeMesh('erhu_soundbox_shell', drumGeo, matWood));
    drumMesh.position.set(0, L.drumCenterY, 0);
    animGroup.add(drumMesh);

    // Front Python-Skin Membrane & Carved Bezel
    const skinGeo = makeBeveledExtrude(makeHexPoints(L.rDrum * 0.90), 0.012 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S });
    const skinMesh = markNamedPart(makeMesh('erhu_python_membrane', skinGeo, matSkinBase));
    skinMesh.position.set(0, L.drumCenterY, L.drumHalfLen - 0.001 * S);
    animGroup.add(skinMesh);

    mountSurfaceDecal('erhu_python_decal', skinMesh, decalPython, [L.rDrum * 1.72, L.rDrum * 1.72], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    const frontBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPoints(L.rDrum * 1.035), 0.018 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.005 * S, holes: [drumInnerPts]
    }));
    const frontBezel = markNamedPart(makeMesh('erhu_front_bezel', frontBezelGeo, matWoodDark));
    frontBezel.position.set(0, L.drumCenterY, L.drumHalfLen - 0.002 * S);
    animGroup.add(frontBezel);

    // Rear Carved Openwork Sound Window (Yinchuang) for Back-3/4 Polish
    const backChamber = makeMesh('erhu_back_chamber', makeBeveledExtrude(makeHexPoints(L.rDrum * 0.85), 0.012 * S, 0.001 * S, { axis: 'z' }), matChamber);
    backChamber.position.set(0, L.drumCenterY, -L.drumHalfLen + 0.002 * S);
    const backRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPoints(L.rDrum * 1.035), 0.020 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.005 * S, holes: [drumInnerPts]
    }));
    const backRim = markNamedPart(makeMesh('erhu_back_rim', backRimGeo, matWoodDark));
    backRim.position.set(0, L.drumCenterY, -L.drumHalfLen - 0.002 * S);

    const latticeZ = -L.drumHalfLen - 0.004 * S;
    const latticeRingGeo = makeBeveledExtrude(makeHexPoints(L.rDrum * 0.56), 0.008 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.002 * S, holes: [makeHexPoints(L.rDrum * 0.42)]
    });
    const latticeRing = makeMesh('erhu_sound_window_ring', latticeRingGeo, matWood);
    latticeRing.position.set(0, L.drumCenterY, latticeZ);
    const latticeBarH = makeMesh('erhu_sound_window_bar_h', makeRoundedBox(L.rDrum * 1.66, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.4), matWood);
    latticeBarH.position.set(0, L.drumCenterY, latticeZ - 0.001 * S);
    const latticeBarV = makeMesh('erhu_sound_window_bar_v', makeRoundedBox(0.009 * S, L.rDrumFlat * 1.66, 0.008 * S, 0.002 * S, 1, 2.4), matWood);
    latticeBarV.position.set(0, L.drumCenterY, latticeZ - 0.007 * S);
    const latticeHub = makeMesh('erhu_sound_window_hub', makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, 2, 2.4), matBrass);
    latticeHub.rotation.z = Math.PI * 0.25;
    latticeHub.position.set(0, L.drumCenterY, latticeZ - 0.005 * S);
    const innerGlowCore = makeMesh('erhu_sound_window_glow', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
    innerGlowCore.position.set(0, L.drumCenterY, -L.drumHalfLen + 0.008 * S);
    animGroup.add(backChamber, backRim, latticeRing, latticeBarH, latticeBarV, latticeHub, innerGlowCore);

    // 2. Soundbox Base (Qintuo), Felt Pad & Tailpiece
    const qintuoY = L.standRaiseY + L.padH + L.qintuoH * 0.5;
    const qintuoMesh = markNamedPart(makeMesh('erhu_qintuo_base', bakeConvexEdgeHighlight(makeRoundedBox(L.qintuoW, L.qintuoH, L.qintuoD, 0.008 * S, 2, 2.4, 0.92)), matWoodDark));
    qintuoMesh.position.set(0, qintuoY, 0);
    const qintuoPad = makeMesh('erhu_qintuo_pad', makeRoundedBox(L.qintuoW * 0.90, L.padH, L.qintuoD * 0.90, 0.003 * S, 1, 2.5), matCloth);
    qintuoPad.position.set(0, L.standRaiseY + L.padH * 0.5, 0);
    const tailAnchor = makeMesh('erhu_tailpiece_anchor', makeRoundedBox(0.024 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
    tailAnchor.position.set(0, qintuoY, L.qintuoD * 0.5 - 0.002 * S);
    animGroup.add(qintuoMesh, qintuoPad, tailAnchor);

    // 3. Bridge (Qinma) & Crimson Mute Pad
    const bridgeZ = L.drumHalfLen + 0.011 * S;
    const bridgeMesh = markNamedPart(makeMesh('erhu_bridge', makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.3, 0.65), matBamboo));
    bridgeMesh.position.set(0, L.drumCenterY + 0.004 * S, bridgeZ);
    const mutePad = makeMesh('erhu_mute_pad', makeRoundedBox(0.022 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.4), matCloth);
    mutePad.position.set(0, L.drumCenterY - 0.022 * S, L.drumHalfLen + 0.009 * S);
    animGroup.add(bridgeMesh, mutePad);

    // 4. Neck Column (Qingang), Brass Collar & Qianjin Silk Wrap
    const neckGeo = makeLatheProfile([
        [0, 0],
        [L.rNeckBot, 0],
        [L.rNeckBot * 0.98, L.neckTotalH * 0.25],
        [L.rNeckTop * 1.06, L.neckTotalH * 0.68],
        [L.rNeckTop, L.neckTotalH],
        [0, L.neckTotalH]
    ], 14);
    const neckMesh = markNamedPart(makeMesh('erhu_neck_stem', neckGeo, matWood));
    neckMesh.position.set(0, L.standRaiseY + L.padH + L.qintuoH - 0.006 * S, 0);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rNeckBot * 1.48, 0], [L.rNeckBot * 1.56, 0.009 * S],
        [L.rNeckBot * 1.32, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const neckCollar = makeMesh('erhu_neck_collar', collarGeo, matBrass);
    neckCollar.position.set(0, L.drumCenterY + L.rDrumFlat - 0.006 * S, 0);
    collarGeo.dispose();

    const qianjinGeo = wrapRibbonOnSurface(L.rNeckTop * 1.12, -0.014 * S, 0.014 * S, {
        turns: 4.5, samples: 48, thickness: 0.0032 * S, width: 0.0045 * S, embed: 0.0005 * S, profile: 'round'
    });
    const qianjinWrap = markNamedPart(makeMesh('erhu_qianjin_wrap', qianjinGeo, matCloth));
    qianjinWrap.position.set(0, L.qianjinY, 0);
    const qianjinLoop = makeMesh('erhu_qianjin_loop', makeRoundedBox(0.016 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.4), matBrass);
    qianjinLoop.position.set(0, L.qianjinY, 0.014 * S);
    animGroup.add(neckMesh, neckCollar, qianjinWrap, qianjinLoop);

    // 5. Crescent Scroll Finial (Qintou) with Jade Inlays
    const scrollPts = [
        [0, L.neckTopY - 0.014 * S, 0],
        [0, L.neckTopY + 0.026 * S, -0.006 * S],
        [0, L.neckTopY + 0.062 * S, -0.028 * S],
        [0, L.neckTopY + 0.074 * S, -0.066 * S],
        [0, L.neckTopY + 0.056 * S, -0.094 * S],
        [0, L.neckTopY + 0.032 * S, -0.088 * S],
        [0, L.neckTopY + 0.036 * S, -0.068 * S]
    ];
    const scrollRadii = [L.rNeckTop * 1.10, L.rNeckTop * 1.24, L.rNeckTop * 1.38, L.rNeckTop * 1.32, L.rNeckTop * 1.08, L.rNeckTop * 0.85, L.rNeckTop * 0.65];
    const scrollMesh = markNamedPart(makeMesh('erhu_finial_scroll', makeTaperedTube(scrollPts, scrollRadii, 22, 10, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
    }), matWood));
    const crestPts = [
        [0, L.neckTopY + 0.028 * S, 0.004 * S],
        [0, L.neckTopY + 0.072 * S, -0.022 * S],
        [0, L.neckTopY + 0.088 * S, -0.066 * S],
        [0, L.neckTopY + 0.068 * S, -0.100 * S]
    ];
    const finialCrest = makeMesh('erhu_finial_crest', makeTaperedTube(crestPts, [0.005 * S, 0.007 * S, 0.006 * S, 0.003 * S], 14, 8), matBrass);
    animGroup.add(scrollMesh, finialCrest);

    for (const sgn of [-1, 1]) {
        const inlay = makeMesh(`erhu_finial_inlay_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.0095 * S, 10, 8), matJade);
        inlay.scale.set(0.45, 1.0, 1.0);
        inlay.position.set(sgn * (L.rNeckTop * 1.15), L.neckTopY + 0.048 * S, -0.076 * S);
        animGroup.add(inlay);
    }

    // 6. Articulated Tuning Pegs (Qinzhou)
    const pegGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rPegTip, -0.016 * S], [L.rPegTip * 1.15, 0.03 * S],
        [L.rPegBase * 0.92, L.pegLen * 0.62], [L.rPegBase * 1.28, L.pegLen * 0.86],
        [L.rPegBase * 1.08, L.pegLen], [0, L.pegLen]
    ], 10);
    const pegCapGeo = makeLatheProfile([
        [0, L.pegLen - 0.004 * S], [L.rPegBase * 1.24, L.pegLen - 0.004 * S],
        [L.rPegBase * 0.95, L.pegLen + 0.012 * S], [0, L.pegLen + 0.016 * S]
    ], 10);

    const pegDefs = [
        { name: 'peg_upper_pivot', y: L.pegUpperY, spin: bowPose * 0.45 },
        { name: 'peg_lower_pivot', y: L.pegLowerY, spin: -bowPose * 0.35 }
    ];
    for (const pd of pegDefs) {
        const pegPivot = markNamedPart(mountPivotAtLocal(pd.name, animGroup, [0, pd.y, 0], {
            role: 'tuning_peg', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: [-180, 180] }
        }));
        const pegOff = makeOffsetGroup(pegPivot, `${pd.name}_offset`, { rot: [0, 0, pd.spin] });
        const shaft = makeMesh(`${pd.name}_shaft`, pegGeo, matWoodDark);
        shaft.rotation.x = -Math.PI * 0.5;
        const cap = makeMesh(`${pd.name}_cap`, pegCapGeo, matJade);
        cap.rotation.x = -Math.PI * 0.5;
        const ring = makeMesh(`${pd.name}_collar`, makeRoundedBox(L.rPegBase * 2.5, L.rPegBase * 2.5, 0.009 * S, 0.003 * S, 1, 2.4), matBrass);
        ring.position.set(0, 0, -L.pegLen * 0.72);
        pegOff.add(shaft, cap, ring);
    }
    pegGeo.dispose(); pegCapGeo.dispose();

    // 7. Dual Taut Strings (Inner & Outer)
    const strTopZ = 0.010 * S;
    const strMidZ = 0.025 * S;
    const strBrgZ = bridgeZ + 0.007 * S;
    const strBotZ = L.qintuoD * 0.5 + 0.005 * S;
    const strPairs = [
        { tag: 'inner', x: -0.0048 * S, yTop: L.pegUpperY, r: 0.0014 * S },
        { tag: 'outer', x: 0.0048 * S, yTop: L.pegLowerY, r: 0.0011 * S }
    ];
    for (const sp of strPairs) {
        makeStrutBetween(`erhu_string_${sp.tag}_peg`, [sp.x, sp.yTop, -0.020 * S], [sp.x, sp.yTop, strTopZ], sp.r, matString, { parent: animGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`erhu_string_${sp.tag}_up`, [sp.x, sp.yTop, strTopZ], [sp.x * 0.85, L.qianjinY, strMidZ], sp.r, matString, { parent: animGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`erhu_string_${sp.tag}_mid`, [sp.x * 0.85, L.qianjinY, strMidZ], [sp.x, L.drumCenterY + 0.006 * S, strBrgZ], sp.r, matString, { parent: animGroup, embed: 0.002 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`erhu_string_${sp.tag}_low`, [sp.x, L.drumCenterY + 0.006 * S, strBrgZ], [sp.x * 0.9, qintuoY, strBotZ], sp.r, matString, { parent: animGroup, embed: 0.003 * S, radialSeg: 6, shadow: false });
    }

    // 8. Articulated Bamboo Bow (Qingong)
    const bowY = L.drumCenterY + L.rDrumFlat + 0.022 * S;
    const bowZ = L.drumHalfLen - 0.006 * S;
    const bowPivot = markNamedPart(mountPivotAtLocal('bow_pivot', animGroup, [0, bowY, bowZ], {
        role: 'bow_stroke', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-20, 20] }, defaultOpenRatio: bowPose
    }));
    const bowSlideX = (bowPose - 0.35) * 0.14 * S;
    const bowPitchZ = (1.0 - bowPose) * 0.14 - 0.06;
    const bowYawY = 0.08 + bowPose * 0.10;
    const bowOff = makeOffsetGroup(bowPivot, 'bow_pose_offset', {
        rot: [0.04, bowYawY, bowPitchZ],
        pos: [bowSlideX, 0, 0.036 * S]
    });

    const halfBow = L.bowLen * 0.5;
    const bowStickPts = [
        [-halfBow, 0.002 * S, 0.010 * S],
        [-halfBow * 0.55, 0.018 * S, 0.018 * S],
        [0, 0.024 * S, 0.020 * S],
        [halfBow * 0.55, 0.018 * S, 0.018 * S],
        [halfBow, 0.004 * S, 0.010 * S]
    ];
    const bowStick = markNamedPart(makeMesh('erhu_bow_stick', makeTaperedTube(bowStickPts, [L.rBow * 0.72, L.rBow * 0.92, L.rBow, L.rBow * 0.98, L.rBow * 1.12], 20, 8), matBamboo));
    const bowHairPts = [
        [-halfBow + 0.010 * S, 0.001 * S, 0.002 * S],
        [0, 0.001 * S, 0.000 * S],
        [halfBow - 0.026 * S, 0.001 * S, 0.002 * S]
    ];
    const bowHair = makeMesh('erhu_bow_hair', makeTaperedTube(bowHairPts, 0.0038 * S, 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }), matHorsehair, false);
    const bowFrog = makeMesh('erhu_bow_frog', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4)), matWoodDark);
    bowFrog.position.set(halfBow - 0.024 * S, 0.003 * S, 0.007 * S);
    const bowFerrule = makeMesh('erhu_bow_ferrule', makeRoundedBox(0.014 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4), matBrass);
    bowFerrule.position.set(halfBow - 0.050 * S, 0.002 * S, 0.006 * S);
    const bowScrewGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0085 * S, 0.012 * S], [0.0075 * S, 0.022 * S], [0, 0.024 * S]], 10);
    const bowScrew = makeMesh('erhu_bow_screw', bowScrewGeo, matBrass);
    bowScrew.rotation.z = -Math.PI * 0.5;
    bowScrew.position.set(halfBow - 0.002 * S, 0.004 * S, 0.009 * S);
    bowScrewGeo.dispose();
    const bowTip = makeMesh('erhu_bow_tip_cap', makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matJade);
    bowTip.position.set(-halfBow + 0.006 * S, 0.002 * S, 0.006 * S);
    bowOff.add(bowStick, bowHair, bowFrog, bowFerrule, bowScrew, bowTip);

    // 9. Optional Carved Wooden Concert Display Stand
    if (hasDisplayStand) {
        const standBase = markNamedPart(makeMesh('erhu_stand_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.010 * S, 2, 2.4, 0.94)), matStand));
        standBase.position.set(0, L.standBaseH * 0.5 + 0.012 * S, 0);
        const standTier = makeMesh('erhu_stand_riser', bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.78, 0.028 * S, L.standD * 0.78, 0.007 * S, 2, 2.4)), matWoodDark);
        standTier.position.set(0, L.standBaseH + 0.024 * S, 0);
        const standCushion = makeMesh('erhu_stand_velvet_pad', makeRoundedBox(L.qintuoW * 1.12, 0.018 * S, L.qintuoD * 1.10, 0.006 * S, 2, 2.3), matCloth);
        standCushion.position.set(0, L.standRaiseY - 0.005 * S, 0);
        const standGlowStrip = makeMesh('erhu_stand_accent_led', makeRoundedBox(L.standW * 0.62, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        standGlowStrip.position.set(0, L.standBaseH + 0.012 * S, L.standD * 0.39 + 0.004 * S);
        animGroup.add(standBase, standTier, standCushion, standGlowStrip);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`erhu_stand_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.036 * S, 0.006 * S, 1, 2.4), matBrass);
                foot.position.set(sx * (L.standW * 0.42), 0.009 * S, sz * (L.standD * 0.40));
                animGroup.add(foot);
            }
            const cradlePts = [
                [sx * (L.qintuoW * 0.56), L.standBaseH + 0.016 * S, -0.024 * S],
                [sx * (L.qintuoW * 0.62), L.standRaiseY + 0.045 * S, -0.040 * S],
                [sx * (L.qintuoW * 0.56), L.drumCenterY + 0.020 * S, -0.068 * S]
            ];
            const upright = makeMesh(`erhu_stand_cradle_${tag}`, makeTaperedTube(cradlePts, [0.014 * S, 0.012 * S, 0.009 * S], 12, 8), matStand);
            animGroup.add(upright);
        }

        makeStrutBetween('erhu_stand_rear_rail', [-L.qintuoW * 0.56, L.drumCenterY + 0.014 * S, -0.068 * S], [L.qintuoW * 0.56, L.drumCenterY + 0.014 * S, -0.068 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        const rearSpine = makeMesh('erhu_stand_rear_spine', makeRoundedBox(0.032 * S, L.drumCenterY - L.standBaseH + 0.14 * S, 0.022 * S, 0.006 * S, 2, 2.4), matStand);
        rearSpine.position.set(0, (L.standBaseH + L.drumCenterY + 0.12 * S) * 0.5, -L.standD * 0.34);
        const neckRest = makeMesh('erhu_stand_neck_yoke', makeRoundedBox(0.046 * S, 0.018 * S, 0.072 * S, 0.005 * S, 1, 2.4), matCloth);
        neckRest.position.set(0, L.drumCenterY + L.rDrumFlat + 0.055 * S, -0.042 * S);
        animGroup.add(rearSpine, neckRest);

        const plaqueFrame = makeMesh('erhu_stand_plaque_frame', makeRoundedBox(0.116 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.4), matBrass);
        mountOnBounds(plaqueFrame, standBase, '+z', 0.002 * S, [0, 0.002 * S, 0], animGroup);
        mountSurfaceDecal('erhu_stand_plaque_decal', plaqueFrame, decalPlaque, [0.106 * S, 0.028 * S], {
            face: '+z', surfaceOffset: 0.004, parent: animGroup
        });
    }

    // 10. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.standRaiseY + L.padH + L.qintuoH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.neckTopY + 0.08 * S, -0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('interior_socket', bowOff, [0, 0.015 * S, 0.01 * S], [0, 0, 0], { accepts: ['vfx_trail', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_erhu_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}