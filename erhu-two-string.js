// Asset: erhu_two_string | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Chinese two-string bowed fiddle (Erhu) with hexagonal python-skin resonator,
// rear lattice soundhole, twin fluted tuning pegs, captured horsehair bow, silk tassel, and carved stage stand.

export const meta = {
    id: 'erhu_two_string',
    name: 'Erhu Two-String Fiddle',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'stage_display', 'cultural_artifact'],
    sceneTags: ['erhu', 'instrument', 'music', 'strings', 'traditional', 'chinese', 'stage', 'wood', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_gold', options: ['rosewood_gold', 'ebony_jade', 'sandalwood_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.12, step: 0.02 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concert Rosewood Erhu', values: { colorway: 'rosewood_gold', accentColor: '', neckRatio: 1.0, hasStand: true, hasTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Erhu Solo', values: { colorway: 'sandalwood_crimson', accentColor: '', neckRatio: 0.90, hasStand: false, hasTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Master Ebony Stage Set', values: { colorway: 'ebony_jade', accentColor: '', neckRatio: 1.12, hasStand: true, hasTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Recital Stage Glow', values: { colorway: 'rosewood_gold', accentColor: '#FF9E2C', neckRatio: 1.04, hasStand: true, hasTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ebony Solo with Tassel', values: { colorway: 'ebony_jade', accentColor: '#2EE6A6', neckRatio: 1.06, hasStand: false, hasTassel: true, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['guzheng_concert_zither', 'pipa_four_string_lute', 'traditional_music_stand', 'wooden_performance_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeSkinnedTube, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_gold', 'ebony_jade', 'sandalwood_crimson'], 'rosewood_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckRatio = clamp(options.neckRatio, 0.90, 1.12, 1.0);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasTassel = options.hasTassel !== undefined ? Boolean(options.hasTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckRatio, hasStand, hasTassel, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rosewood_gold: {
            wood: '#6E2E24', darkWood: '#4A1D16', bamboo: '#D4A55D', brass: '#D4A24C',
            ivory: '#F4ECDC', silk: '#C93B4B', skinBase: '#D9C8A9', skinDark: '#5B4631',
            hair: '#F7F2E8', steel: '#C8D2DC', glow: '#FF9E2C'
        },
        ebony_jade: {
            wood: '#2B282C', darkWood: '#1D1B1F', bamboo: '#C9A86A', brass: '#CFA656',
            ivory: '#EFECE6', silk: '#2C8C6B', skinBase: '#D6C9B2', skinDark: '#473D32',
            hair: '#F4F1EA', steel: '#CFD8E2', glow: '#2EE6A6'
        },
        sandalwood_crimson: {
            wood: '#8A482B', darkWood: '#5E2E1A', bamboo: '#DEB26E', brass: '#DCAC54',
            ivory: '#F6EEDF', silk: '#B8293A', skinBase: '#DECBA8', skinDark: '#634A30',
            hair: '#F8F4EC', steel: '#C6D0DA', glow: '#FF7A3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standLift = hasStand ? 0.068 * S : 0;
    const baseBlockH = 0.044 * S;
    const rBox = 0.064 * S;
    const boxApothem = rBox * 0.8660254;
    const boxD = 0.136 * S;
    const boxCenterY = standLift + baseBlockH + boxApothem - 0.006 * S;
    const neckLen = 0.68 * S * neckRatio;
    const neckTopY = boxCenterY + boxApothem + neckLen;

    const L = strictLayout({
        S, standLift, hasStand, hasTassel,
        baseBlockW: 0.098 * S, baseBlockH, baseBlockD: 0.144 * S,
        baseCenterY: standLift + baseBlockH * 0.5,
        rBox, boxApothem, boxD, boxCenterY,
        boxFrontZ: boxD * 0.5 + 0.008 * S,
        boxRearZ: -(boxD * 0.5 + 0.008 * S),
        rNeckBot: 0.0135 * S, rNeckTop: 0.0105 * S,
        neckLen, neckTopY,
        pegUpperY: neckTopY - 0.062 * S,
        pegLowerY: neckTopY - 0.132 * S,
        qianjinY: neckTopY - 0.245 * S,
        rPegThick: 0.014 * S, rPegTip: 0.0065 * S, pegHandleLen: 0.128 * S, pegTipLen: 0.032 * S,
        bowY: boxCenterY + boxApothem + 0.036 * S,
        bowZ: 0.022 * S,
        bowHalfSpan: 0.37 * S,
        bowStroke: 0.20 * S,
        standW: 0.27 * S, standH: 0.036 * S, standD: 0.24 * S,
        standFootH: 0.014 * S,
        standPostZ: -0.096 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matWood = makeMat('mat_erhu_wood', 'wood_natural', { color: pal.wood, roughness: 0.66, metalness: 0.03, clearcoat: 0.22, clearcoatRoughness: 0.35 });
    const matDarkWood = makeMat('mat_erhu_darkwood', 'secondary_trim', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBamboo = makeMat('mat_erhu_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.62, metalness: 0.02 });
    const matBrass = makeMat('mat_erhu_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_erhu_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matIvory = makeMat('mat_erhu_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.42, metalness: 0.04 });
    const matSilk = makeMat('mat_erhu_silk', 'cloth_accent', { color: pal.silk, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matHair = makeMat('mat_erhu_hair', 'cloth_accent', { color: pal.hair, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matSkin = makeMat('mat_erhu_skin', 'organic_skin', { color: pal.skinBase, roughness: 0.58, metalness: 0.02, microKind: 'scales' });
    const matGlow = makeMat('mat_erhu_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPythonDecal = makeCanvasDecal('decal_python_skin', (ctx, w, h) => {
        ctx.fillStyle = pal.skinBase;
        ctx.fillRect(0, 0, w, h);
        const rows = 9, cols = 9;
        const cw = w / cols, ch = h / rows;
        for (let r = -1; r <= rows; r++) {
            for (let c = -1; c <= cols; c++) {
                const cx = (c + (r % 2 === 0 ? 0.5 : 0)) * cw;
                const cy = r * ch + ch * 0.5;
                const isDark = ((r * 3 + c * 2) % 5 === 0) || ((r + c) % 4 === 0);
                ctx.beginPath();
                ctx.moveTo(cx, cy - ch * 0.46);
                ctx.lineTo(cx + cw * 0.46, cy);
                ctx.lineTo(cx, cy + ch * 0.46);
                ctx.lineTo(cx - cw * 0.46, cy);
                ctx.closePath();
                ctx.fillStyle = isDark ? pal.skinDark : '#E8D9BC';
                ctx.fill();
                ctx.strokeStyle = '#3B2B1C';
                ctx.lineWidth = 3.2;
                ctx.stroke();
            }
        }
        ctx.strokeStyle = '#4A2B18';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, roughness: 0.56, metalness: 0.02, clipCircle: true });

    const matLatticeDecal = makeCanvasDecal('decal_sound_lattice', (ctx, w, h) => {
        ctx.fillStyle = '#140C09';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.wood;
        ctx.lineWidth = 14;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.5);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.44, h * 0.5 + Math.sin(a) * h * 0.44);
            ctx.stroke();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 512, roughness: 0.72, metalness: 0.08, clipCircle: true });

    const matPlaqueDecal = makeCanvasDecal('decal_stand_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A1D12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERHU  ·  二胡', w * 0.5, h * 0.52, w - 44);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_erhu_wood) matByName.mat_erhu_wood.color.set(p.wood);
        if (matByName.mat_erhu_darkwood) matByName.mat_erhu_darkwood.color.set(p.darkWood);
        if (matByName.mat_erhu_bamboo) matByName.mat_erhu_bamboo.color.set(p.bamboo);
        if (matByName.mat_erhu_brass) matByName.mat_erhu_brass.color.set(p.brass);
        if (matByName.mat_erhu_silk) matByName.mat_erhu_silk.color.set(p.silk);
        if (matByName.mat_erhu_glow) {
            matByName.mat_erhu_glow.color.set(g);
            setDayEmissive(matByName.mat_erhu_glow, g, 0.22);
            setNightEmissive(matByName.mat_erhu_glow, g, 1.45);
        }
    });

    // ---- 1. Hexagonal Soundbox (Qin Tong) & Rear Carved Soundhole ----
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        hexPts.push([Math.cos(a) * L.rBox, Math.sin(a) * L.rBox]);
    }
    const hexTrimPts = hexPts.map(([x, y]) => [x * 1.035, y * 1.035]);

    const soundboxMesh = markNamedPart(makeMesh(
        'erhu_soundbox',
        bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.boxD, 0.008 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 })),
        matWood
    ));
    soundboxMesh.position.set(0, L.boxCenterY, 0);
    animGroup.add(soundboxMesh);

    const bezelGeo = makeBeveledExtrude(hexTrimPts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const frontBezel = makeMesh('erhu_front_bezel', bezelGeo, matIvory);
    frontBezel.position.set(0, L.boxCenterY, L.boxD * 0.5 - 0.004 * S);
    const rearBezel = makeMesh('erhu_rear_bezel', bezelGeo, matDarkWood);
    rearBezel.position.set(0, L.boxCenterY, -(L.boxD * 0.5 - 0.004 * S));
    animGroup.add(frontBezel, rearBezel);
    bezelGeo.dispose();

    const decalDiam = L.boxApothem * 1.72;
    mountSurfaceDecal('erhu_python_decal', soundboxMesh, matPythonDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('erhu_lattice_decal', soundboxMesh, matLatticeDecal, [decalDiam * 0.96, decalDiam * 0.96], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const latticeSpan = L.boxApothem * 1.38;
    for (const offset of [-0.018 * S, 0.018 * S]) {
        const barH = makeMesh(`erhu_rear_lattice_h_${offset > 0 ? 'u' : 'd'}`, makeRoundedBox(latticeSpan, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.4), matWood);
        barH.position.set(0, L.boxCenterY + offset, L.boxRearZ - 0.006 * S);
        const barV = makeMesh(`erhu_rear_lattice_v_${offset > 0 ? 'l' : 'r'}`, makeRoundedBox(0.007 * S, latticeSpan, 0.006 * S, 0.002 * S, 1, 2.4), matWood);
        barV.position.set(offset, L.boxCenterY, L.boxRearZ - 0.011 * S);
        animGroup.add(barH, barV);
    }

    // ---- 2. Base Block (Qin Tuo), Bridge (Qin Ma), Damper & Tailpiece ----
    const baseBlock = markNamedPart(makeMesh(
        'erhu_base_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseBlockW, L.baseBlockH, L.baseBlockD, 0.009 * S, 2, L.smooth, 0.92)),
        matDarkWood
    ));
    baseBlock.position.set(0, L.baseCenterY, 0);
    animGroup.add(baseBlock);

    for (const sgn of [-1, 1]) {
        const bolster = makeMesh(`erhu_base_bolster_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, L.baseBlockH * 0.72, L.baseBlockD * 0.84, 0.005 * S, 1, 2.4), matWood);
        bolster.position.set(sgn * (L.baseBlockW * 0.48), L.baseCenterY - 0.002 * S, 0);
        animGroup.add(bolster);
    }

    const baseFelt = makeMesh('erhu_base_felt_pad', makeRoundedBox(L.baseBlockW * 0.86, 0.008 * S, L.baseBlockD * 0.86, 0.003 * S, 1, 2.5), matSilk);
    baseFelt.position.set(0, L.standLift + 0.004 * S, 0);
    animGroup.add(baseFelt);

    const tailPinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.009 * S, 0.014 * S], [0.005 * S, 0.022 * S], [0, 0.024 * S]], 10);
    const tailPin = makeMesh('erhu_tailpiece_pin', tailPinGeo, matBrass);
    tailPin.rotation.x = Math.PI * 0.5;
    tailPin.position.set(0, L.baseCenterY, L.baseBlockD * 0.48);
    animGroup.add(tailPin);
    tailPinGeo.dispose();

    const bridgeMesh = markNamedPart(makeMesh('erhu_bridge', makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4, 0.82), matBamboo));
    mountOnBounds(bridgeMesh, soundboxMesh, '+z', 0.002 * S, [0, 0.005 * S, 0], animGroup);

    const damperMesh = makeMesh('erhu_damper_pad', makeRoundedBox(0.026 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.3), matSilk);
    mountOnBounds(damperMesh, soundboxMesh, '+z', 0.002 * S, [0, -0.024 * S, 0], animGroup);

    // ---- 3. Vertical Neck (Qin Gan), Curved Headstock (Qin Tou) & Qianjin ----
    const neckBotY = L.baseCenterY + 0.004 * S;
    const neckGeo = makeLatheProfile([
        [0, neckBotY],
        [L.rNeckBot, neckBotY],
        [L.rNeckBot, L.boxCenterY + L.boxApothem + 0.04 * S],
        [L.rNeckTop * 1.06, L.qianjinY],
        [L.rNeckTop, L.neckTopY],
        [0, L.neckTopY]
    ], 14);
    const neckMesh = markNamedPart(makeMesh('erhu_neck', neckGeo, matWood));
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rNeckBot * 1.48, 0], [L.rNeckBot * 1.56, 0.008 * S],
        [L.rNeckBot * 1.32, 0.020 * S], [0, 0.020 * S]
    ], 14);
    const neckCollar = makeMesh('erhu_neck_collar', collarGeo, matBrass);
    neckCollar.position.set(0, L.boxCenterY + L.boxApothem - 0.004 * S, 0);
    animGroup.add(neckCollar);
    collarGeo.dispose();

    const headPts = [
        [0, L.neckTopY - 0.014 * S, 0],
        [0, L.neckTopY + 0.045 * S, -0.006 * S],
        [0, L.neckTopY + 0.088 * S, -0.032 * S],
        [0, L.neckTopY + 0.104 * S, -0.072 * S],
        [0, L.neckTopY + 0.086 * S, -0.102 * S],
        [0, L.neckTopY + 0.056 * S, -0.108 * S]
    ];
    const headRadii = [L.rNeckTop * 1.04, L.rNeckTop * 1.16, L.rNeckTop * 1.24, L.rNeckTop * 1.12, L.rNeckTop * 0.90, L.rNeckTop * 0.68];
    const headstockMesh = markNamedPart(makeMesh('erhu_headstock', makeTaperedTube(headPts, headRadii, 16, 12, { capEnds: true }), matWood));
    animGroup.add(headstockMesh);

    const finialPos = headPts[headPts.length - 1];
    const finialCap = makeMesh('erhu_finial_cap', makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.3), matBrass);
    finialCap.position.set(finialPos[0], finialPos[1] - 0.004 * S, finialPos[2]);
    const finialGem = makeMesh('erhu_finial_gem', new THREE.SphereGeometry(0.011 * S, 10, 8), matGlow);
    finialGem.position.set(finialPos[0], finialPos[1] + 0.014 * S, finialPos[2] - 0.008 * S);
    animGroup.add(finialCap, finialGem);

    const qianjinWrapGeo = makeLatheProfile([
        [0, 0], [L.rNeckTop * 1.38, 0], [L.rNeckTop * 1.46, 0.010 * S],
        [L.rNeckTop * 1.38, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const qianjinWrap = markNamedPart(makeMesh('erhu_qianjin_wrap', qianjinWrapGeo, matSilk));
    qianjinWrap.position.set(0, L.qianjinY - 0.010 * S, 0);
    const qianjinLoop = makeMesh('erhu_qianjin_loop', makeRoundedBox(0.016 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4), matSilk);
    qianjinLoop.position.set(0, L.qianjinY, L.rNeckTop + 0.008 * S);
    animGroup.add(qianjinWrap, qianjinLoop);
    qianjinWrapGeo.dispose();

    // ---- 4. Twin Articulated Tuning Pegs (Qin Zhou) ----
    const pegGeo = makeLatheProfile([
        [0, -L.pegTipLen], [L.rPegTip, -L.pegTipLen],
        [L.rPegTip * 1.35, 0.02 * S],
        [L.rPegThick * 0.85, L.pegHandleLen * 0.55],
        [L.rPegThick * 1.15, L.pegHandleLen * 0.86],
        [L.rPegThick * 0.96, L.pegHandleLen],
        [0, L.pegHandleLen]
    ], 12);
    const pegCapGeo = makeLatheProfile([
        [0, L.pegHandleLen - 0.008 * S],
        [L.rPegThick * 1.02, L.pegHandleLen - 0.004 * S],
        [L.rPegThick * 0.86, L.pegHandleLen + 0.010 * S],
        [0, L.pegHandleLen + 0.014 * S]
    ], 12);

    const pegUpperPivot = markNamedPart(mountPivotAtLocal('peg_upper_pivot', animGroup, [0, L.pegUpperY, 0], {
        role: 'tuning_peg', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const pegUpperMesh = makeMesh('erhu_peg_upper', pegGeo, matDarkWood);
    pegUpperMesh.rotation.z = Math.PI * 0.5;
    const pegUpperCap = makeMesh('erhu_peg_upper_cap', pegCapGeo, matIvory);
    pegUpperCap.rotation.z = Math.PI * 0.5;
    pegUpperPivot.add(pegUpperMesh, pegUpperCap);

    const pegLowerPivot = markNamedPart(mountPivotAtLocal('peg_lower_pivot', animGroup, [0, L.pegLowerY, 0], {
        role: 'tuning_peg', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const pegLowerMesh = makeMesh('erhu_peg_lower', pegGeo, matDarkWood);
    pegLowerMesh.rotation.z = Math.PI * 0.5;
    const pegLowerCap = makeMesh('erhu_peg_lower_cap', pegCapGeo, matIvory);
    pegLowerCap.rotation.z = Math.PI * 0.5;
    pegLowerPivot.add(pegLowerMesh, pegLowerCap);
    pegGeo.dispose();
    pegCapGeo.dispose();

    // ---- 5. Two Taut Metallic Strings (Inner D & Outer A) ----
    const bridgeFrontZ = L.boxFrontZ + 0.014 * S;
    const qianjinZ = L.rNeckTop + 0.016 * S;
    const stringDefs = [
        { tag: 'inner', xOff: -0.0055 * S, rStr: 0.0020 * S, pegY: L.pegLowerY },
        { tag: 'outer', xOff: 0.0055 * S, rStr: 0.0017 * S, pegY: L.pegUpperY }
    ];
    for (const sDef of stringDefs) {
        const pTail = [sDef.xOff * 0.8, L.baseCenterY + 0.002 * S, L.baseBlockD * 0.50 + 0.012 * S];
        const pBridge = [sDef.xOff, L.boxCenterY + 0.005 * S, bridgeFrontZ];
        const pQian = [sDef.xOff * 0.72, L.qianjinY, qianjinZ];
        const pPeg = [sDef.xOff * 0.6, sDef.pegY, 0.005 * S];
        makeStrutBetween(`erhu_string_${sDef.tag}_low`, pTail, pBridge, sDef.rStr, matSteel, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 });
        makeStrutBetween(`erhu_string_${sDef.tag}_mid`, pBridge, pQian, sDef.rStr, matSteel, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 });
        makeStrutBetween(`erhu_string_${sDef.tag}_top`, pQian, pPeg, sDef.rStr, matSteel, { parent: animGroup, embed: 0.004 * S, radialSeg: 6 });
    }

    // ---- 6. Articulated Horsehair Bow (Qin Gong) ----
    const bowPivot = markNamedPart(mountPivotAtLocal('bow_pivot', animGroup, [0, L.bowY, L.bowZ], {
        role: 'bow_stroke', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.bowStroke, L.bowStroke] }, defaultOpenRatio: 0.0
    }));
    const bowOff = makeOffsetGroup(bowPivot, 'bow_pose_offset', { rot: [0.04, 0.08, 0.06] });

    const bowPts = [
        [-L.bowHalfSpan, 0.012 * S, 0.022 * S],
        [-L.bowHalfSpan * 0.55, 0.030 * S, 0.046 * S],
        [0, 0.036 * S, 0.054 * S],
        [L.bowHalfSpan * 0.55, 0.026 * S, 0.042 * S],
        [L.bowHalfSpan, 0.006 * S, 0.018 * S]
    ];
    const bowRadii = [0.0042 * S, 0.0052 * S, 0.0058 * S, 0.0064 * S, 0.0068 * S];
    const bowRod = markNamedPart(makeMesh('erhu_bow_rod', makeTaperedTube(bowPts, bowRadii, 18, 8, { capEnds: true }), matBamboo));
    const bowFrog = makeMesh('erhu_bow_frog', makeRoundedBox(0.038 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4), matDarkWood);
    bowFrog.position.set(L.bowHalfSpan - 0.022 * S, -0.004 * S, 0.010 * S);
    const bowFerrule = makeMesh('erhu_bow_ferrule', makeRoundedBox(0.018 * S, 0.015 * S, 0.015 * S, 0.004 * S, 1, 2.4), matBrass);
    bowFerrule.position.set(L.bowHalfSpan + 0.008 * S, 0.004 * S, 0.016 * S);
    const bowTipCap = makeMesh('erhu_bow_tip_cap', makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4), matIvory);
    bowTipCap.position.set(-L.bowHalfSpan - 0.004 * S, 0.010 * S, 0.020 * S);
    bowOff.add(bowRod, bowFrog, bowFerrule, bowTipCap);

    makeStrutBetween(
        'erhu_bow_hair',
        [-L.bowHalfSpan + 0.004 * S, 0.008 * S, 0.016 * S],
        [L.bowHalfSpan - 0.026 * S, -0.004 * S, 0.008 * S],
        0.0030 * S, matHair, { parent: bowOff, embed: 0.006 * S, radialSeg: 6 }
    );

    // ---- 7. Optional Skinned Silk Headstock Tassel ----
    if (hasTassel) {
        const tX = finialPos[0];
        const tY = finialPos[1] - 0.014 * S;
        const tZ = finialPos[2];
        const knotBead = makeMesh('erhu_tassel_knot', new THREE.SphereGeometry(0.010 * S, 10, 8), matSilk);
        knotBead.position.set(tX, tY, tZ);
        const tasselBell = makeMesh('erhu_tassel_bell', makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4), matBrass);
        tasselBell.position.set(tX, tY - 0.012 * S, tZ);
        animGroup.add(knotBead, tasselBell);

        const tasselPts = [
            [tX, tY - 0.016 * S, tZ],
            [tX, tY - 0.068 * S, tZ - 0.004 * S],
            [tX, tY - 0.125 * S, tZ - 0.002 * S],
            [tX, tY - 0.175 * S, tZ + 0.004 * S]
        ];
        const tasselRadii = [0.006 * S, 0.012 * S, 0.014 * S, 0.008 * S];
        makeSkinnedTube('erhu_silk_tassel', tasselPts, tasselRadii, matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: animGroup, pinRoot: true, tubularSeg: 12, radialSeg: 8
        });
    }

    // ---- 8. Optional Carved Stage Display Stand ----
    if (hasStand) {
        const plinthY = L.standFootH + L.standH * 0.5;
        const standPlinth = markNamedPart(makeMesh(
            'erhu_stand_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standH, L.standD, 0.010 * S, 2, L.smooth, 0.94)),
            matDarkWood
        ));
        standPlinth.position.set(0, plinthY, 0);
        animGroup.add(standPlinth);

        const standDeck = makeMesh(
            'erhu_stand_deck',
            makeRoundedBox(L.standW * 0.86, 0.018 * S, L.standD * 0.84, 0.006 * S, 2, L.smooth),
            matWood
        );
        standDeck.position.set(0, L.standFootH + L.standH + 0.009 * S, 0);
        animGroup.add(standDeck);

        const footGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, L.standFootH + 0.004 * S], [0, L.standFootH + 0.004 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`erhu_stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.standW * 0.38), 0, sz * (L.standD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const glowChannel = makeMesh(
            'erhu_stand_glow_channel',
            makeRecessedPanel(L.standW * 0.62, 0.014 * S, 0.026 * S, 0.005 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' }),
            matDarkWood
        );
        glowChannel.position.set(0, L.standFootH + L.standH + 0.020 * S, L.standD * 0.32);
        const glowStrip = makeMesh('erhu_stand_uplight', makeRoundedBox(L.standW * 0.52, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow);
        glowStrip.position.set(0, L.standFootH + L.standH + 0.023 * S, L.standD * 0.32);
        animGroup.add(glowChannel, glowStrip);

        for (const sgn of [-1, 1]) {
            const cradleArm = makeMesh(
                `erhu_stand_cradle_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.022 * S, 0.056 * S, 0.11 * S, 0.006 * S, 1, 2.4),
                matWood
            );
            cradleArm.position.set(sgn * (L.baseBlockW * 0.56), L.standLift + 0.014 * S, 0);
            animGroup.add(cradleArm);
        }

        const spineTopY = L.boxCenterY + L.boxApothem + 0.24 * S;
        const spinePts = [
            [0, L.standFootH + L.standH, L.standPostZ],
            [0, L.boxCenterY, L.standPostZ - 0.012 * S],
            [0, spineTopY - 0.04 * S, L.standPostZ + 0.018 * S],
            [0, spineTopY, -0.022 * S]
        ];
        const standSpine = markNamedPart(makeMesh('erhu_stand_spine', makeTaperedTube(spinePts, [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S], 14, 10, { capEnds: true }), matDarkWood));
        const neckYoke = makeMesh('erhu_stand_neck_yoke', makeRoundedBox(0.046 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.4), matSilk);
        neckYoke.position.set(0, spineTopY, -0.006 * S);
        const rearBrace = makeMesh('erhu_stand_rear_brace', makeRoundedBox(L.standW * 0.54, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4), matBrass);
        rearBrace.position.set(0, L.standFootH + L.standH + 0.014 * S, L.standPostZ);
        animGroup.add(standSpine, neckYoke, rearBrace);

        const plaqueFrame = makeMesh('erhu_stand_plaque_frame', makeRoundedBox(0.128 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
        mountOnBounds(plaqueFrame, standPlinth, '+z', 0.003 * S, [0, 0.001 * S, 0], animGroup);
        mountSurfaceDecal('erhu_stand_plaque_decal', plaqueFrame, matPlaqueDecal, [0.114 * S, 0.026 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, L.qianjinY - 0.06 * S, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tabletop_center', animGroup, [0, L.standLift, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_erhu_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}