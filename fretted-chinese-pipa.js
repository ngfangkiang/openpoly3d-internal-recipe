// Asset: fretted_chinese_pipa | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Traditional 4-string pear-shaped fretted Chinese pipa with vaulted rosewood back,
// paulownia soundboard, 6 xiang + 18 pin frets, scrolled pegbox, silk tassel, and museum cradle.

export const meta = {
    id: 'fretted_chinese_pipa',
    name: 'Fretted Chinese Pipa',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument'],
    sceneTags: ['pipa', 'lute', 'chinese', 'instrument', 'music', 'artisan', 'wood', 'showcase'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_rosewood', options: ['imperial_rosewood', 'sandalwood_amber', 'jade_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.19, step: 0.02 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Rosewood Concert', values: { colorway: 'imperial_rosewood', accentColor: '', bodyDepth: 0.14, hasDisplayStand: true, hasSilkTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Sandalwood Solo', values: { colorway: 'sandalwood_amber', accentColor: '', bodyDepth: 0.11, hasDisplayStand: false, hasSilkTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Museum Edition', values: { colorway: 'jade_lacquer', accentColor: '', bodyDepth: 0.19, hasDisplayStand: true, hasSilkTassel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Gallery Uplight', values: { colorway: 'imperial_rosewood', accentColor: '#FF9E2C', bodyDepth: 0.15, hasDisplayStand: true, hasSilkTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Jade Lacquer', values: { colorway: 'jade_lacquer', accentColor: '#4BE3B5', bodyDepth: 0.14, hasDisplayStand: true, hasSilkTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['guzheng_concert_zither', 'erhu_two_string_fiddle', 'bamboo_dizi_flute_set', 'carved_rosewood_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_rosewood', 'sandalwood_amber', 'jade_lacquer'], 'imperial_rosewood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.11, 0.19, 0.14);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasDisplayStand, hasSilkTassel, nightMode, scale: S });

    const PALETTES = {
        imperial_rosewood: {
            backWood: '#5A2724', board: '#E2BA82', ivory: '#F5EBDC', brass: '#D4A24C',
            velvet: '#8F2432', plinth: '#2F1B18', trimDark: '#3A1A16', glow: '#FF9E2C'
        },
        sandalwood_amber: {
            backWood: '#7E4B2A', board: '#EBD0A2', ivory: '#F7F0E2', brass: '#C48F45',
            velvet: '#2A4E82', plinth: '#3B271A', trimDark: '#4D2D18', glow: '#FFB347'
        },
        jade_lacquer: {
            backWood: '#252A30', board: '#E8D4B0', ivory: '#70B89E', brass: '#D8B05A',
            velvet: '#23594A', plinth: '#1E2328', trimDark: '#1A1F24', glow: '#4BE3B5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.44 * S,
        plinthH: 0.11 * S,
        plinthD: 0.36 * S,
        bodyBotY: (hasDisplayStand ? 0.155 : 0.025) * S,
        bodyH: 0.62 * S,
        bodyHalfW: 0.17 * S,
        bodyD: bodyDepth * S,
        boardThick: 0.018 * S,
        neckH: 0.23 * S,
        neckWBot: 0.072 * S,
        neckWTop: 0.046 * S,
        neckD: 0.036 * S,
        pegboxH: 0.145 * S,
        pegboxW: 0.046 * S,
        pegboxD: 0.044 * S,
        pegLen: 0.095 * S,
        bridgeYOffset: 0.148 * S,
        fretBaseZ: 0.018 * S,
        smoothness: Math.max(2.25, roleProfile.smoothness || 2.35)
    });

    const matBack = makeMat('mat_pipa_rosewood', 'wood_natural', {
        color: pal.backWood, roughness: 0.42, metalness: 0.04,
        microKind: 'wood', hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.22
    });
    const matBoard = makeMat('mat_pipa_soundboard', 'primary_surface', {
        color: pal.board, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matIvory = makeMat('mat_pipa_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_pipa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_pipa_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_pipa_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.78, metalness: 0.04, microKind: 'wood'
    });
    const matDarkTrim = makeMat('mat_pipa_trim_dark', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.62, metalness: 0.04, microKind: 'wood'
    });
    const matGlow = makeMat('mat_pipa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipa_rosewood) matByName.mat_pipa_rosewood.color.set(p.backWood);
        if (matByName.mat_pipa_soundboard) matByName.mat_pipa_soundboard.color.set(p.board);
        if (matByName.mat_pipa_ivory) matByName.mat_pipa_ivory.color.set(p.ivory);
        if (matByName.mat_pipa_brass) matByName.mat_pipa_brass.color.set(p.brass);
        if (matByName.mat_pipa_velvet) matByName.mat_pipa_velvet.color.set(p.velvet);
        if (matByName.mat_pipa_plinth) matByName.mat_pipa_plinth.color.set(p.plinth);
        if (matByName.mat_pipa_trim_dark) matByName.mat_pipa_trim_dark.color.set(p.trimDark);
        if (matByName.mat_pipa_glow) {
            matByName.mat_pipa_glow.color.set(g);
            setDayEmissive(matByName.mat_pipa_glow, g, 0.28);
            setNightEmissive(matByName.mat_pipa_glow, g, 1.45);
        }
    });

    // Pear contour helper (t in [0..1] from bottom base to neck shoulder)
    const evalPearHalfW = (t) => {
        const u = Math.max(0, Math.min(1, t));
        if (u <= 0.34) {
            const k = u / 0.34;
            return L.bodyHalfW * Math.pow(Math.sin(k * Math.PI * 0.5), 0.72);
        }
        const k = (u - 0.34) / 0.66;
        const taper = 0.5 * (1 + Math.cos(k * Math.PI));
        return (L.neckWBot * 0.5) + (L.bodyHalfW - L.neckWBot * 0.5) * Math.pow(taper, 1.15);
    };

    const evalBackDepth = (t) => {
        const u = Math.max(0, Math.min(1, t));
        return Math.max(0.016 * S, L.bodyD * Math.sin(Math.pow(u, 0.78) * Math.PI * 0.86 + 0.14));
    };

    // 1. Vaulted Rosewood Back Shell (D-section loft along +Y, normalHint -Z, binormalHint +X)
    const dProfile = [];
    const arcSteps = 12;
    for (let i = 0; i <= arcSteps; i++) {
        const a = -Math.PI * 0.5 + (i / arcSteps) * Math.PI;
        dProfile.push([Math.cos(a), Math.sin(a)]);
    }
    const backPath = [];
    const backStations = [];
    const stationTs = [0.0, 0.05, 0.14, 0.25, 0.34, 0.48, 0.64, 0.80, 0.92, 1.0];
    for (const t of stationTs) {
        backPath.push([0, L.bodyBotY + t * L.bodyH, 0]);
        backStations.push({
            t,
            profile: dProfile,
            scaleX: t === 0 ? 0.018 * S : evalBackDepth(t),
            scaleY: t === 0 ? 0.028 * S : evalPearHalfW(t)
        });
    }
    const backShellGeo = makeLoftSurface(backPath, backStations, {
        tubularSeg: 24, radialSeg: 18, normalHint: [0, 0, -1], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const backShell = markNamedPart(makeMesh('pipa_back_shell', backShellGeo, matBack));
    animGroup.add(backShell);

    // Back spine inlay & carved medallion for rich back_34 visual quality
    const spinePts = [];
    for (let i = 1; i <= 8; i++) {
        const t = 0.08 + (i / 9) * 0.82;
        spinePts.push([0, L.bodyBotY + t * L.bodyH, -evalBackDepth(t) + 0.002 * S]);
    }
    const backSpine = markNamedPart(makeMesh('pipa_back_spine_inlay', makeTaperedTube(spinePts, [0.005 * S, 0.009 * S, 0.006 * S], {
        tubularSeg: 16, radialSeg: 6, profile: 'd_trim', normalHint: [0, 0, -1]
    }), matBrass));
    animGroup.add(backSpine);

    const backMedallionY = L.bodyBotY + 0.36 * L.bodyH;
    const backMedallionZ = -evalBackDepth(0.36) - 0.003 * S;
    const backMedallion = makeMesh('pipa_back_medallion', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.007 * S], [0.026 * S, 0.012 * S], [0, 0.014 * S]
    ], 14), matIvory);
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, backMedallionY, backMedallionZ + 0.006 * S);
    animGroup.add(backMedallion);

    // 2. Paulownia Soundboard (pear-shaped beveled extrude sealed flush to z=0)
    const pear2D = [];
    const halfSamples = 18;
    for (let i = 0; i <= halfSamples; i++) {
        const t = i / halfSamples;
        const w = Math.max(0.012 * S, evalPearHalfW(t) - 0.004 * S);
        pear2D.push([w, t * L.bodyH]);
    }
    for (let i = halfSamples; i >= 0; i--) {
        const t = i / halfSamples;
        const w = Math.max(0.012 * S, evalPearHalfW(t) - 0.004 * S);
        pear2D.push([-w, t * L.bodyH]);
    }
    const boardGeo = makeBeveledExtrude(pear2D, L.boardThick, 0.004 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S
    });
    const soundboard = markNamedPart(makeMesh('pipa_soundboard', boardGeo, matBoard));
    soundboard.position.set(0, L.bodyBotY, L.boardThick * 0.5 - 0.001 * S);
    animGroup.add(soundboard);

    // Soundboard decorative rosette & crescent soundhole inlay decal
    const matSoundboardArt = makeCanvasDecal('mat_pipa_soundboard_art', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx + Math.cos(ang) * w * 0.20, cy + Math.sin(ang) * w * 0.20);
            ctx2d.rotate(ang);
            ctx2d.fillStyle = pal.backWood;
            ctx2d.beginPath();
            ctx2d.ellipse(0, 0, w * 0.065, w * 0.028, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#3B1E14';
        ctx2d.beginPath();
        ctx2d.arc(cx - w * 0.14, cy - h * 0.18, w * 0.045, 0.2, Math.PI * 1.4);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(cx + w * 0.14, cy - h * 0.18, w * 0.045, -0.4, Math.PI * 0.8);
        ctx2d.fill();
    }, { size: 512, clipCircle: true, roughness: 0.65, metalness: 0.08 });
    mountSurfaceDecal('pipa_rosette_decal', soundboard, matSoundboardArt, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.055 * S], parent: animGroup
    });

    // Asymmetric tortoiseshell plucking guard (hushou) on lower right belly
    const guardPts = [
        [0.015 * S, 0], [0.068 * S, 0.025 * S], [0.082 * S, 0.085 * S],
        [0.052 * S, 0.145 * S], [0.012 * S, 0.125 * S]
    ];
    const pickguard = makeMesh('pipa_pickguard', makeBeveledExtrude(guardPts, 0.004 * S, 0.0015 * S, {
        axis: 'z', bevelSegments: 1, cornerRadius: 0.008 * S
    }), matDarkTrim);
    pickguard.position.set(0.032 * S, L.bodyBotY + 0.17 * S, L.fretBaseZ + 0.001 * S);
    animGroup.add(pickguard);

    // 3. Turned Bottom Endpin
    const endpin = makeMesh('pipa_endpin', makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.015 * S, 0.008 * S], [0.009 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.026 * S]
    ], 12), matBrass);
    endpin.rotation.x = Math.PI;
    endpin.position.set(0, L.bodyBotY + 0.008 * S, -0.008 * S);
    animGroup.add(endpin);

    // 4. Tapered Rosewood Neck & Bent-Back Pegbox + Ruyi Cloud Scroll
    const shoulderY = L.bodyBotY + L.bodyH;
    const neckTopY = shoulderY + L.neckH;
    const neckMesh = markNamedPart(makeMesh('pipa_neck', makeRoundedBox(L.neckWBot, L.neckH + 0.025 * S, L.neckD, 0.010 * S, {
        segments: 2, smoothness: L.smoothness, taper: L.neckWTop / L.neckWBot, taperAnchor: 'bottom'
    }), matBack));
    neckMesh.position.set(0, shoulderY + L.neckH * 0.5 - 0.010 * S, L.fretBaseZ - L.neckD * 0.5 - 0.002 * S);
    animGroup.add(neckMesh);

    const neckCollar = makeMesh('pipa_neck_collar', makeRoundedBox(L.neckWBot * 1.12, 0.024 * S, L.neckD * 1.15, 0.007 * S, 2, L.smoothness), matIvory);
    neckCollar.position.set(0, shoulderY + 0.004 * S, L.fretBaseZ - L.neckD * 0.48);
    animGroup.add(neckCollar);

    // Pegbox group angled slightly backward (-16 deg) for authentic pipa head silhouette
    const pegboxGroup = makeRoundedBox(L.pegboxW, L.pegboxH, L.pegboxD, 0.009 * S, 2, L.smoothness);
    const pegboxRoot = markNamedPart(mountPivotAtLocal('headstock_pivot', animGroup, [0, neckTopY, L.fretBaseZ - L.neckD * 0.5], {
        role: 'static_mount', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 5] }
    }));
    const pegboxTilt = new THREE.Group();
    pegboxTilt.name = 'headstock_tilt_offset';
    pegboxTilt.rotation.set(-0.28, 0, 0);
    pegboxRoot.add(pegboxTilt);

    const pegboxBody = markNamedPart(makeMesh('pipa_pegbox', pegboxGroup, matBack));
    pegboxBody.position.set(0, L.pegboxH * 0.5 - 0.008 * S, 0);
    pegboxTilt.add(pegboxBody);

    const pegboxSlot = makeMesh('pipa_pegbox_recess', makeRecessedPanel(L.pegboxW * 0.72, L.pegboxH * 0.76, 0.018 * S, 0.007 * S, 0.012 * S, 0.003 * S), matDarkTrim);
    pegboxSlot.position.set(0, L.pegboxH * 0.50, L.pegboxD * 0.5 - 0.004 * S);
    pegboxTilt.add(pegboxSlot);

    // Carved Ruyi / Bat-Wing Headstock Scroll Finial
    const scrollPts = [
        [-0.022 * S, 0], [0.022 * S, 0], [0.038 * S, 0.032 * S], [0.044 * S, 0.068 * S],
        [0.024 * S, 0.098 * S], [0, 0.112 * S], [-0.024 * S, 0.098 * S],
        [-0.044 * S, 0.068 * S], [-0.038 * S, 0.032 * S]
    ];
    const scrollFinial = markNamedPart(makeMesh('pipa_headstock_scroll', bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, 0.028 * S, 0.006 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.008 * S
    })), matBack));
    scrollFinial.position.set(0, L.pegboxH - 0.018 * S, -0.004 * S);
    pegboxTilt.add(scrollFinial);

    const scrollGem = makeMesh('pipa_scroll_cabochon', makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.017 * S, 0.006 * S], [0.011 * S, 0.011 * S], [0, 0.013 * S]
    ], 12), matGlow);
    scrollGem.rotation.x = Math.PI * 0.5;
    scrollGem.position.set(0, L.pegboxH + 0.042 * S, 0.012 * S);
    pegboxTilt.add(scrollGem);

    // 4 Turned Tuning Pegs (2 left +X, 2 right -X)
    const pegGeo = makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.008 * S, 0.028 * S], [0.012 * S, 0.056 * S],
        [0.015 * S, 0.070 * S], [0.010 * S, 0.080 * S], [0.014 * S, 0.090 * S], [0, L.pegLen]
    ], 12);
    const pegCapGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.012 * S, 0.007 * S], [0, 0.011 * S]
    ], 10);
    const pegOffsetsY = [L.pegboxH * 0.28, L.pegboxH * 0.68];
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const [idx, py] of pegOffsetsY.entries()) {
            const peg = markNamedPart(makeMesh(`pipa_tuning_peg_${sideTag}_${idx + 1}`, pegGeo, matDarkTrim));
            peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            peg.position.set(sx * (L.pegboxW * 0.25), py, 0);
            pegboxTilt.add(peg);

            const cap = makeMesh(`pipa_peg_tip_${sideTag}_${idx + 1}`, pegCapGeo, matIvory);
            cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(sx * (L.pegboxW * 0.25 + L.pegLen - 0.005 * S), py, 0);
            pegboxTilt.add(cap);
        }
    }
    pegGeo.dispose();
    pegCapGeo.dispose();

    // 5. Nut (Shankou), 6 High Xiang Frets + 18 Graduated Pin Frets
    const nutMesh = markNamedPart(makeMesh('pipa_nut_shankou', makeRoundedBox(L.neckWTop * 0.96, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.2), matIvory));
    nutMesh.position.set(0, neckTopY - 0.008 * S, L.fretBaseZ + 0.006 * S);
    animGroup.add(nutMesh);

    // 6 Upper Xiang Frets along neck
    for (let i = 0; i < 6; i++) {
        const u = (i + 1) / 7;
        const fy = neckTopY - 0.018 * S - u * (L.neckH - 0.020 * S);
        const fw = (L.neckWTop + u * (L.neckWBot - L.neckWTop)) * 0.94;
        const fDepth = (0.017 - u * 0.003) * S;
        const xiang = makeMesh(`pipa_xiang_fret_${i + 1}`, makeRoundedBox(fw, 0.009 * S, fDepth, 0.002 * S, 1, 2.2), matBack);
        xiang.position.set(0, fy, L.fretBaseZ + fDepth * 0.5 - 0.003 * S);
        const xiangCap = makeMesh(`pipa_xiang_cap_${i + 1}`, makeRoundedBox(fw * 0.96, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.1), matIvory);
        xiangCap.position.set(0, fy, L.fretBaseZ + fDepth - 0.002 * S);
        animGroup.add(xiang, xiangCap);
    }

    // 18 Graduated Pin Frets along upper soundboard (musical logarithmic spacing)
    const pinTopY = shoulderY - 0.014 * S;
    const pinBotY = L.bodyBotY + L.bridgeYOffset + 0.145 * S;
    const pinSpan = pinTopY - pinBotY;
    for (let i = 0; i < 18; i++) {
        const u = i / 17;
        const logPos = Math.pow(u, 0.84);
        const fy = pinTopY - logPos * pinSpan;
        const fw = (0.068 + u * 0.046) * S;
        const pin = makeMesh(`pipa_pin_fret_${i + 1}`, makeRoundedBox(fw, 0.0055 * S, 0.0095 * S, 0.0015 * S, 1, 2.1), matIvory);
        pin.position.set(0, fy, L.fretBaseZ + 0.0038 * S);
        animGroup.add(pin);
    }

    // 6. Sculpted Fushou Bridge & 4 Graduated Brass/Silk Strings
    const bridgeY = L.bodyBotY + L.bridgeYOffset;
    const bridgeBase = markNamedPart(makeMesh('pipa_bridge_fushou', makeRoundedBox(0.118 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, L.smoothness), matBack));
    bridgeBase.position.set(0, bridgeY, L.fretBaseZ + 0.008 * S);
    const bridgeSaddle = makeMesh('pipa_bridge_saddle', makeRoundedBox(0.082 * S, 0.009 * S, 0.014 * S, 0.002 * S, 1, 2.2), matIvory);
    bridgeSaddle.position.set(0, bridgeY + 0.012 * S, L.fretBaseZ + 0.016 * S);
    animGroup.add(bridgeBase, bridgeSaddle);

    for (const sx of [-1, 1]) {
        const wing = makeMesh(`pipa_bridge_wing_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.2), matBrass);
        wing.position.set(sx * 0.062 * S, bridgeY, L.fretBaseZ + 0.006 * S);
        animGroup.add(wing);
    }

    const stringZNut = L.fretBaseZ + 0.0165 * S;
    const stringZBridge = L.fretBaseZ + 0.022 * S;
    const stringRadii = [0.0025 * S, 0.0021 * S, 0.0018 * S, 0.0015 * S];
    for (let i = 0; i < 4; i++) {
        const frac = (i - 1.5) / 1.5;
        const xBridge = frac * 0.027 * S;
        const xNut = frac * 0.013 * S;
        const strMesh = makeStrutBetween(
            `pipa_string_${i + 1}`,
            [xBridge, bridgeY + 0.010 * S, stringZBridge],
            [xNut, neckTopY - 0.006 * S, stringZNut],
            stringRadii[i], matBrass, { embed: 0.003 * S, radialSeg: 6, parent: animGroup }
        );
        if (i === 0) markNamedPart(strMesh);
        makeStrutBetween(
            `pipa_string_head_${i + 1}`,
            [xNut, neckTopY - 0.006 * S, stringZNut],
            [xNut * 0.7, neckTopY + L.pegboxH * 0.45, L.fretBaseZ - 0.016 * S],
            stringRadii[i] * 0.9, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 7. Optional Chinese Silk Knot & Skinned Tassel Chain
    if (hasSilkTassel) {
        const tasselAnchor = [-L.pegboxW * 0.56, neckTopY + 0.015 * S, L.fretBaseZ - L.neckD * 0.45];
        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, tasselAnchor, {
            role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] },
            idleMotion: { swayAmpDeg: 5, swayHz: 0.55 }
        }));

        const knotRing = makeMesh('pipa_tassel_ring', new THREE.TorusGeometry(0.011 * S, 0.003 * S, 8, 16), matBrass);
        knotRing.rotation.y = Math.PI * 0.5;
        tasselPivot.add(knotRing);

        const panchangKnot = makeMesh('pipa_tassel_knot', makeRoundedBox(0.028 * S, 0.028 * S, 0.012 * S, 0.005 * S, 2, 2.3), matVelvet);
        panchangKnot.rotation.z = Math.PI * 0.25;
        panchangKnot.position.set(-0.010 * S, -0.036 * S, 0);
        tasselPivot.add(panchangKnot);

        const jadeBead = makeMesh('pipa_tassel_bead', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow);
        jadeBead.position.set(-0.012 * S, -0.068 * S, 0);
        tasselPivot.add(jadeBead);

        makeSkinnedTube('pipa_silk_tassel', [
            [0, -0.004 * S, 0],
            [-0.010 * S, -0.065 * S, 0.002 * S],
            [-0.015 * S, -0.145 * S, 0.005 * S],
            [-0.018 * S, -0.235 * S, 0.004 * S]
        ], [0.004 * S, 0.007 * S, 0.014 * S, 0.019 * S], matVelvet, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 14, radialSeg: 8
        });
    }

    // 8. Optional Carved Rosewood Museum Display Stand, Rear Easel & Brass Plaque
    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 3, L.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, -0.035 * S);
        animGroup.add(plinth);

        const velvetPad = makeMesh('showcase_velvet_pad', makeRoundedBox(L.plinthW * 0.86, 0.014 * S, L.plinthD * 0.84, 0.006 * S, 2, L.smoothness), matVelvet);
        velvetPad.position.set(0, L.plinthH + 0.004 * S, -0.035 * S);
        animGroup.add(velvetPad);

        const uplightStrip = makeMesh('stand_uplight_strip', makeRoundedBox(L.plinthW * 0.54, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.2), matGlow, false);
        uplightStrip.position.set(0, L.plinthH + 0.011 * S, 0.068 * S);
        animGroup.add(uplightStrip);

        const footGeo = makeRoundedBox(0.075 * S, 0.022 * S, 0.075 * S, 0.008 * S, 2, L.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.38), 0.011 * S, -0.035 * S + sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Twin curved cradle arms supporting the lower pear belly
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const armPts = [
                [sx * 0.095 * S, L.plinthH - 0.012 * S, -0.025 * S],
                [sx * 0.132 * S, L.bodyBotY + 0.035 * S, -0.018 * S],
                [sx * 0.142 * S, L.bodyBotY + 0.115 * S, 0.006 * S]
            ];
            const arm = markNamedPart(makeMesh(`stand_cradle_arm_${sideTag}`, makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.012 * S], {
                tubularSeg: 12, radialSeg: 8, widthHint: [0, 0, 1]
            }), matPlinth));
            animGroup.add(arm);

            const cushion = makeMesh(`stand_cradle_pad_${sideTag}`, makeRoundedBox(0.028 * S, 0.044 * S, 0.032 * S, 0.008 * S, 2, 2.2), matVelvet);
            cushion.position.set(sx * 0.136 * S, L.bodyBotY + 0.108 * S, 0.004 * S);
            animGroup.add(cushion);
        }

        // Rear angled easel column + padded neck yoke for true back_34 structural integrity
        const yokeY = shoulderY - 0.035 * S;
        const yokeZ = -evalBackDepth(0.92) - 0.012 * S;
        makeStrutBetween('stand_rear_column', [0, L.plinthH - 0.012 * S, -0.155 * S], [0, yokeY, yokeZ - 0.012 * S], [0.018 * S, 0.013 * S], matPlinth, {
            embed: 0.014 * S, radialSeg: 10, parent: animGroup
        });
        makeStrutBetween('stand_rear_brace', [0, L.plinthH + 0.015 * S, -0.055 * S], [0, L.bodyBotY + 0.28 * S, -0.118 * S], 0.011 * S, matBrass, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
        const rearYoke = makeMesh('stand_rear_yoke', makeRoundedBox(0.095 * S, 0.030 * S, 0.034 * S, 0.009 * S, 2, L.smoothness), matVelvet);
        rearYoke.position.set(0, yokeY, yokeZ + 0.004 * S);
        animGroup.add(rearYoke);

        // Front museum brass spec plaque (strictly via mountOnBounds + mountSurfaceDecal)
        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.24 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, L.smoothness), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_pipa_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1B1410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#F7E7C4';
            ctx2d.font = 'bold 46px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CHINESE PIPA', w * 0.5, h * 0.38, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('4-STRING FRETTED LUTE', w * 0.5, h * 0.72, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.21 * S, 0.054 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        addAutoCollider(plinth, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    const topY = neckTopY + L.pegboxH + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, topY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([backShell, neckMesh], { name: 'col_pipa_main', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}