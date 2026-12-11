// Asset: hexagonal_chinese_erhu | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Traditional Hexagonal Chinese Erhu (六角二胡) with snakeskin soundboard, carved rear lattice,
// articulated tuning pegs, arched bamboo bow, skinned silk tassel, and optional display plinth.

export const meta = {
    id: 'hexagonal_chinese_erhu',
    name: 'Hexagonal Chinese Erhu',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'cultural_artifact'],
    sceneTags: ['erhu', 'instrument', 'chinese', 'music', 'hexagonal', 'wood', 'artisan', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_rosewood', options: ['imperial_rosewood', 'sandalwood_gold', 'ebony_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.88, step: 0.05 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        hasBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Rosewood Erhu', values: { colorway: 'imperial_rosewood', accentColor: '', neckLength: 0.78, hasStand: true, hasBow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Solo Erhu', values: { colorway: 'sandalwood_gold', accentColor: '', neckLength: 0.68, hasStand: false, hasBow: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Concert Erhu', values: { colorway: 'ebony_jade', accentColor: '', neckLength: 0.88, hasStand: true, hasBow: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Gallery Night Spotlight', values: { colorway: 'imperial_rosewood', accentColor: '#FF9E2C', neckLength: 0.78, hasStand: true, hasBow: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Concert Bowed Silhouette', values: { colorway: 'sandalwood_gold', accentColor: '#3FB950', neckLength: 0.83, hasStand: false, hasBow: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['traditional_chinese_guzheng', 'carved_pipa_lute', 'bamboo_dizi_flute_stand', 'antique_music_score_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_rosewood', 'sandalwood_gold', 'ebony_jade'], 'imperial_rosewood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.68, 0.88, 0.78);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const hasBow = options.hasBow !== undefined ? Boolean(options.hasBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, neckLength, hasStand, hasBow, nightMode, scale: S });

    const PALETTES = {
        imperial_rosewood: {
            wood: '#6B241E', woodDark: '#3F1412', brass: '#D4A24C', ivory: '#F3E8D2',
            silk: '#C93B4B', bamboo: '#D8B168', plinth: '#2A1D1B', velvet: '#5A1B24', glow: '#FF9E2C'
        },
        sandalwood_gold: {
            wood: '#8C522B', woodDark: '#573118', brass: '#DFB256', ivory: '#F7EFE0',
            silk: '#D6453A', bamboo: '#E0BE78', plinth: '#34241A', velvet: '#2E4A3E', glow: '#FFB84D'
        },
        ebony_jade: {
            wood: '#2B282A', woodDark: '#1A181B', brass: '#C9B374', ivory: '#E8F0E6',
            silk: '#2F8A64', bamboo: '#C9A86A', plinth: '#1E2226', velvet: '#1F3A36', glow: '#4CE0A0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasStand ? 0.11 * S : 0;
    const velvetHVal = hasStand ? 0.014 * S : 0;
    const erhuBaseYVal = hasStand ? plinthHVal + velvetHVal - 0.006 * S : 0;
    const qintuoHVal = 0.036 * S;
    const padHVal = 0.012 * S;
    const rHexVal = 0.118 * S;
    const rInVal = rHexVal * 0.8660254;
    const soundboxYVal = erhuBaseYVal + qintuoHVal + padHVal + rInVal - 0.008 * S;
    const neckBotYVal = soundboxYVal + rInVal - 0.022 * S;
    const neckLenVal = neckLength * S;
    const neckTopYVal = neckBotYVal + neckLenVal;

    const L = strictLayout({
        S,
        hasStand,
        hasBow,
        plinthW: 0.46 * S,
        plinthH: plinthHVal,
        plinthD: 0.36 * S,
        velvetH: velvetHVal,
        erhuBaseY: erhuBaseYVal,
        qintuoW: 0.15 * S,
        qintuoH: qintuoHVal,
        qintuoD: 0.21 * S,
        padH: padHVal,
        rHex: rHexVal,
        rIn: rInVal,
        boxD: 0.195 * S,
        soundboxY: soundboxYVal,
        neckBotY: neckBotYVal,
        neckLen: neckLenVal,
        neckTopY: neckTopYVal,
        rNeckBot: 0.019 * S,
        rNeckMid: 0.015 * S,
        rNeckTop: 0.018 * S,
        pegTopY: neckTopYVal - 0.068 * S,
        pegBotY: neckTopYVal - 0.148 * S,
        pegLen: 0.155 * S,
        rPegBase: 0.013 * S,
        qianjinY: neckBotYVal + neckLenVal * 0.56,
        bowY: soundboxYVal + rInVal + 0.024 * S,
        bowZ: 0.195 * S * 0.5 - 0.052 * S,
        topY: neckTopYVal + 0.125 * S
    });

    const matWood = makeMat('mat_erhu_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
    });
    const matWoodDark = makeMat('mat_erhu_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.58, metalness: 0.03
    });
    const matBrass = makeMat('mat_erhu_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_erhu_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.36, metalness: 0.02, microKind: 'horn_bone'
    });
    const matSilk = makeMat('mat_erhu_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBamboo = makeMat('mat_erhu_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.52, metalness: 0.02
    });
    const matSteel = makeMat('mat_erhu_steel', 'metal_hardware', {
        color: '#D8E0E8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_erhu_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_erhu_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCavity = makeMat('mat_erhu_cavity', 'secondary_trim', {
        color: '#120C0B', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_erhu_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSnakeskin = makeCanvasDecal('mat_erhu_snakeskin_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8D9B8';
        ctx2d.fillRect(0, 0, w, h);
        const cols = 10, rows = 10;
        const cw = w / cols, ch = h / rows;
        for (let r = -1; r <= rows; r++) {
            for (let c = -1; c <= cols; c++) {
                const cx = (c + (r % 2 === 0 ? 0.0 : 0.5)) * cw;
                const cy = r * ch;
                const distFromCenter = Math.hypot(cx - w * 0.5, cy - h * 0.5) / (w * 0.5);
                const isDarkPatch = ((c * 3 + r * 5) % 4 === 0) || ((c + r * 2) % 5 === 1);
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy - ch * 0.56);
                ctx2d.lineTo(cx + cw * 0.48, cy);
                ctx2d.lineTo(cx, cy + ch * 0.56);
                ctx2d.lineTo(cx - cw * 0.48, cy);
                ctx2d.closePath();
                if (isDarkPatch) {
                    ctx2d.fillStyle = distFromCenter < 0.55 ? '#59422C' : '#3C2A1C';
                } else {
                    ctx2d.fillStyle = distFromCenter < 0.55 ? '#DFCFA8' : '#C8B288';
                }
                ctx2d.fill();
                ctx2d.strokeStyle = '#7A6245';
                ctx2d.lineWidth = 3;
                ctx2d.stroke();
            }
        }
        const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.22, w * 0.5, h * 0.5, w * 0.50);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(42,24,14,0.34)');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.02, clipCircle: true });

    const matPlaque = makeCanvasDecal('mat_erhu_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191412';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#F5E8C8';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HEXAGONAL ERHU', w * 0.5, h * 0.38, w - 68);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SUZHOU ARTISAN · 1928', w * 0.5, h * 0.70, w - 68);
    }, {
        width: 512, height: 160, roughness: 0.30, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_erhu_wood) matByName.mat_erhu_wood.color.set(p.wood);
        if (matByName.mat_erhu_wood_dark) matByName.mat_erhu_wood_dark.color.set(p.woodDark);
        if (matByName.mat_erhu_brass) matByName.mat_erhu_brass.color.set(p.brass);
        if (matByName.mat_erhu_ivory) matByName.mat_erhu_ivory.color.set(p.ivory);
        if (matByName.mat_erhu_silk) matByName.mat_erhu_silk.color.set(p.silk);
        if (matByName.mat_erhu_bamboo) matByName.mat_erhu_bamboo.color.set(p.bamboo);
        if (matByName.mat_erhu_plinth) matByName.mat_erhu_plinth.color.set(p.plinth);
        if (matByName.mat_erhu_velvet) matByName.mat_erhu_velvet.color.set(p.velvet);
        if (matByName.mat_erhu_glow) {
            matByName.mat_erhu_glow.color.set(g);
            setDayEmissive(matByName.mat_erhu_glow, g, 0.25);
            setNightEmissive(matByName.mat_erhu_glow, g, 1.45);
        }
        if (matByName.mat_erhu_plaque_decal) {
            setDayEmissive(matByName.mat_erhu_plaque_decal, g, 0.14);
            setNightEmissive(matByName.mat_erhu_plaque_decal, g, 0.72);
        }
    });

    // 1. Optional Carved Museum Display Stand & Brass Plaque
    if (L.hasStand) {
        const plinth = markNamedPart(makeMesh('erhu_display_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const velvetPad = makeMesh('erhu_plinth_velvet', makeRoundedBox(L.plinthW * 0.84, L.velvetH, L.plinthD * 0.82, 0.006 * S, 2, 2.4), matVelvet);
        velvetPad.position.set(0, L.plinthH + L.velvetH * 0.5 - 0.004 * S, 0);
        animGroup.add(velvetPad);

        const footGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.072 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`erhu_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), 0.011 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const lightBar = makeMesh('erhu_plinth_accent_bar', makeRoundedBox(L.plinthW * 0.72, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
        lightBar.position.set(0, L.plinthH - 0.008 * S, L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(lightBar);

        const plaqueHousing = markNamedPart(makeMesh('erhu_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.076 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.008 * S, [0, -0.006 * S, 0], animGroup);
        mountSurfaceDecal('erhu_plaque_face', plaqueHousing, matPlaque, [0.245 * S, 0.058 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const postZ = -L.plinthD * 0.34;
        const cradleY = L.neckBotY + L.neckLen * 0.32;
        const postBase = makeMesh('erhu_stand_post_base', makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.5), matBrass);
        postBase.position.set(0, L.plinthH + 0.008 * S, postZ);
        animGroup.add(postBase);
        makeStrutBetween('erhu_stand_post', [0, L.plinthH + 0.004 * S, postZ], [0, cradleY, postZ], [0.016 * S, 0.012 * S], matWoodDark, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('erhu_stand_arm', [0, cradleY, postZ], [0, cradleY, -L.rNeckMid - 0.012 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

        const yokePts = [
            [-0.026 * S, cradleY, 0.010 * S],
            [-0.024 * S, cradleY, -0.018 * S],
            [0, cradleY, -0.024 * S],
            [0.024 * S, cradleY, -0.018 * S],
            [0.026 * S, cradleY, 0.010 * S]
        ];
        const yokeMesh = makeMesh('erhu_stand_yoke', makeTaperedTube(yokePts, 0.008 * S, 10, 6), matVelvet);
        animGroup.add(yokeMesh);
    }

    // 2. Qintuo Base Shoe & Felt Cushion
    const qintuo = markNamedPart(makeMesh('erhu_qintuo_base', bakeConvexEdgeHighlight(makeRoundedBox(L.qintuoW, L.qintuoH, L.qintuoD, 0.010 * S, 2, 2.4)), matWoodDark));
    qintuo.position.set(0, L.erhuBaseY + L.qintuoH * 0.5, 0);
    const feltPad = makeMesh('erhu_base_cushion', makeRoundedBox(L.qintuoW * 0.86, L.padH, L.qintuoD * 0.90, 0.004 * S, 1, 2.4), matVelvet);
    feltPad.position.set(0, L.erhuBaseY + L.qintuoH + L.padH * 0.5 - 0.003 * S, 0);
    animGroup.add(qintuo, feltPad);

    // 3. Hexagonal Soundbox (Qintong), Snakeskin Front & Carved Rear Lattice
    const hexPts = [];
    const hexTrimPts = [];
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        hexPts.push([Math.cos(ang) * L.rHex, Math.sin(ang) * L.rHex]);
        hexTrimPts.push([Math.cos(ang) * (L.rHex + 0.005 * S), Math.sin(ang) * (L.rHex + 0.005 * S)]);
    }
    const soundboxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.boxD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2, smoothBevel: true
    }));
    const soundbox = markNamedPart(makeMesh('erhu_hex_soundbox', soundboxGeo, matWood));
    soundbox.position.set(0, L.soundboxY, 0);
    animGroup.add(soundbox);

    const trimRingGeo = makeBeveledExtrude(hexTrimPts, 0.014 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1,
        holes: [hexPts.map(([x, y]) => [x * 0.89, y * 0.89])]
    });
    const frontRim = makeMesh('erhu_front_hex_trim', trimRingGeo, matIvory);
    frontRim.position.set(0, L.soundboxY, L.boxD * 0.5 - 0.004 * S);
    const backRim = makeMesh('erhu_rear_hex_trim', trimRingGeo, matBrass);
    backRim.position.set(0, L.soundboxY, -L.boxD * 0.5 + 0.004 * S);
    animGroup.add(frontRim, backRim);
    trimRingGeo.dispose();

    const skinDia = L.rIn * 1.78;
    mountSurfaceDecal('erhu_snakeskin_face', soundbox, matSnakeskin, [skinDia, skinDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Carved Hexagonal Lattice Window (YinChuang - Back 3/4 Detail)
    const rearCavityGeo = makeBeveledExtrude(hexPts.map(([x, y]) => [x * 0.82, y * 0.82]), 0.010 * S, 0.002 * S, { axis: 'z' });
    const rearCavity = makeMesh('erhu_rear_sound_cavity', rearCavityGeo, matCavity, false);
    rearCavity.position.set(0, L.soundboxY, -L.boxD * 0.5 - 0.001 * S);
    animGroup.add(rearCavity);
    rearCavityGeo.dispose();

    const innerLatticePts = hexPts.map(([x, y]) => [x * 0.44, y * 0.44]);
    const innerLatticeHole = hexPts.map(([x, y]) => [x * 0.30, y * 0.30]);
    const innerLatticeGeo = makeBeveledExtrude(innerLatticePts, 0.010 * S, 0.002 * S, { axis: 'z', holes: [innerLatticeHole] });
    const innerLattice = markNamedPart(makeMesh('erhu_rear_lattice_ring', innerLatticeGeo, matWoodDark));
    innerLattice.position.set(0, L.soundboxY, -L.boxD * 0.5 - 0.005 * S);
    animGroup.add(innerLattice);
    innerLatticeGeo.dispose();

    const latticeZ = -L.boxD * 0.5 - 0.006 * S;
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const pA = [Math.cos(ang) * L.rHex * 0.34, L.soundboxY + Math.sin(ang) * L.rHex * 0.34, latticeZ];
        const pB = [Math.cos(ang) * L.rHex * 0.84, L.soundboxY + Math.sin(ang) * L.rHex * 0.84, latticeZ];
        makeStrutBetween(`erhu_rear_lattice_spoke_${i + 1}`, pA, pB, 0.0045 * S, matWoodDark, { parent: animGroup, radialSeg: 6, embed: 0.003 * S });
    }
    const latticeHub = makeMesh('erhu_rear_lattice_hub', new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    latticeHub.position.set(0, L.soundboxY, latticeZ - 0.003 * S);
    animGroup.add(latticeHub);

    // 4. Bridge (Qinma) & Sound Dampener Pad on +Z Soundboard
    const bridgeZ = L.boxD * 0.5 + 0.011 * S;
    const bridgeMesh = markNamedPart(makeMesh('erhu_bridge_qinma', makeRoundedBox(0.026 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.4), matIvory));
    bridgeMesh.position.set(0, L.soundboxY, bridgeZ);
    const dampenerMesh = makeMesh('erhu_sound_dampener', makeRoundedBox(0.032 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.4), matVelvet);
    dampenerMesh.position.set(0, L.soundboxY - 0.028 * S, L.boxD * 0.5 + 0.007 * S);
    animGroup.add(bridgeMesh, dampenerMesh);

    // 5. Tapered Neck (Qingan), Brass Ferrules & Qianjin Silk Wrap
    const neckProfile = [
        [0, 0],
        [L.rNeckBot, 0],
        [L.rNeckBot * 0.94, L.neckLen * 0.14],
        [L.rNeckMid, L.neckLen * 0.55],
        [L.rNeckTop, L.neckLen * 0.88],
        [L.rNeckTop * 0.92, L.neckLen],
        [0, L.neckLen]
    ];
    const neckMesh = markNamedPart(makeMesh('erhu_neck_shaft', makeLatheProfile(neckProfile, lodSeg(14, 10)), matWood));
    neckMesh.position.set(0, L.neckBotY, 0);
    animGroup.add(neckMesh);

    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rNeckBot + 0.005 * S, 0], [L.rNeckBot + 0.007 * S, 0.012 * S],
        [L.rNeckBot + 0.004 * S, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(12, 8));
    const neckCollarBot = makeMesh('erhu_neck_ferrule_bot', ferruleGeo, matBrass);
    neckCollarBot.position.set(0, L.soundboxY + L.rIn - 0.004 * S, 0);
    const neckCollarTop = makeMesh('erhu_neck_ferrule_top', ferruleGeo, matIvory);
    neckCollarTop.position.set(0, L.neckTopY - 0.024 * S, 0);
    animGroup.add(neckCollarBot, neckCollarTop);
    ferruleGeo.dispose();

    const qianjinBand = markNamedPart(makeMesh('erhu_qianjin_wrap', makeLatheProfile([
        [0, 0], [L.rNeckMid + 0.004 * S, 0], [L.rNeckMid + 0.005 * S, 0.024 * S], [0, 0.024 * S]
    ], 10), matSilk));
    qianjinBand.position.set(0, L.qianjinY - 0.012 * S, 0);
    const qianjinLoop = makeMesh('erhu_qianjin_loop', makeRoundedBox(0.026 * S, 0.009 * S, 0.028 * S, 0.003 * S, 1, 2.4), matSilk);
    qianjinLoop.position.set(0, L.qianjinY, 0.015 * S);
    animGroup.add(qianjinBand, qianjinLoop);

    // 6. Curved Crescent Scroll Finial (Qintou)
    const scrollPts = [
        [0, L.neckTopY - 0.012 * S, 0],
        [0, L.neckTopY + 0.052 * S, -0.012 * S],
        [0, L.neckTopY + 0.104 * S, -0.052 * S],
        [0, L.neckTopY + 0.114 * S, -0.096 * S],
        [0, L.neckTopY + 0.072 * S, -0.116 * S]
    ];
    const scrollRadii = [L.rNeckTop * 0.96, 0.017 * S, 0.016 * S, 0.014 * S, 0.011 * S];
    const scrollMesh = markNamedPart(makeMesh('erhu_scroll_finial', makeTaperedTube(scrollPts, scrollRadii, lodSeg(16, 10), 10), matWood));
    const scrollTip = makeMesh('erhu_scroll_tip_cap', new THREE.SphereGeometry(0.014 * S, 10, 8), matIvory);
    scrollTip.position.set(0, L.neckTopY + 0.070 * S, -0.116 * S);
    const scrollCrest = makeMesh('erhu_scroll_brass_inlay', makeRoundedBox(0.010 * S, 0.042 * S, 0.022 * S, 0.004 * S, 2, 2.5), matBrass);
    scrollCrest.position.set(0, L.neckTopY + 0.110 * S, -0.068 * S);
    animGroup.add(scrollMesh, scrollTip, scrollCrest);

    // 7. Articulated Tuning Pegs (Qinzhou) & Skinned Silk Tassel
    const pegGeo = makeLatheProfile([
        [0, 0],
        [L.rPegBase * 0.68, 0],
        [L.rPegBase * 0.78, L.pegLen * 0.35],
        [L.rPegBase * 1.15, L.pegLen * 0.58],
        [L.rPegBase * 1.38, L.pegLen * 0.92],
        [L.rPegBase * 1.05, L.pegLen],
        [0, L.pegLen]
    ], lodSeg(12, 8));
    const pegCapGeo = makeLatheProfile([
        [0, 0], [L.rPegBase * 1.12, 0], [L.rPegBase * 0.90, 0.014 * S], [0, 0.016 * S]
    ], 10);

    const pegSpecs = [
        { name: 'peg_top_pivot', meshName: 'erhu_tuning_peg_top', y: L.pegTopY, x: 0.005 * S },
        { name: 'peg_bot_pivot', meshName: 'erhu_tuning_peg_bot', y: L.pegBotY, x: -0.005 * S }
    ];
    for (const ps of pegSpecs) {
        const pegPivot = markNamedPart(mountPivotAtLocal(ps.name, animGroup, [ps.x, ps.y, -L.rNeckTop * 0.4], {
            role: 'tuning_peg', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const pegShaft = makeMesh(ps.meshName, pegGeo, matWoodDark);
        pegShaft.rotation.x = -Math.PI * 0.5;
        const pegCap = makeMesh(`${ps.meshName}_cap`, pegCapGeo, matIvory);
        pegCap.rotation.x = -Math.PI * 0.5;
        pegCap.position.set(0, 0, -L.pegLen + 0.002 * S);
        const pegCollar = makeMesh(`${ps.meshName}_collar`, new THREE.CylinderGeometry(L.rPegBase * 1.05, L.rPegBase * 1.05, 0.014 * S, 8), matBrass);
        pegCollar.rotation.x = Math.PI * 0.5;
        pegCollar.position.set(0, 0, -L.pegLen * 0.16);
        pegPivot.add(pegShaft, pegCap, pegCollar);
    }
    pegGeo.dispose();
    pegCapGeo.dispose();

    // Skinned Crimson Silk Knot & Hanging Tassel
    const tasselAnchor = [-0.005 * S, L.pegBotY - 0.012 * S, -L.pegLen * 0.62];
    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, tasselAnchor, {
        role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-24, 24] }
    }));
    const knotBead = makeMesh('erhu_tassel_knot', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4)), matSilk);
    knotBead.position.set(0, -0.012 * S, 0);
    const knotRing = makeMesh('erhu_tassel_brass_bead', new THREE.SphereGeometry(0.009 * S, 8, 6), matBrass);
    knotRing.position.set(0, -0.028 * S, 0);
    tasselPivot.add(knotBead, knotRing);

    const tasselPts = [
        [0, -0.028 * S, 0],
        [0, -0.068 * S, -0.003 * S],
        [0, -0.118 * S, -0.005 * S],
        [0, -0.165 * S, -0.004 * S]
    ];
    makeSkinnedTube('erhu_silk_tassel', tasselPts, [0.007 * S, 0.011 * S, 0.013 * S, 0.009 * S], matSilk, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
    });

    // 8. Two Steel Strings (Inner D & Outer A)
    const rString = 0.0022 * S;
    const bridgeTipZ = L.boxD * 0.5 + 0.019 * S;
    const tailAnchorY = L.erhuBaseY + L.qintuoH * 0.55;
    const tailAnchorZ = L.boxD * 0.5 - 0.014 * S;
    const stringConfigs = [
        { tag: 'inner', x: -0.0075 * S, pegY: L.pegTopY },
        { tag: 'outer', x: 0.0075 * S, pegY: L.pegBotY }
    ];
    for (const sc of stringConfigs) {
        const pPeg = [sc.x, sc.pegY, 0.006 * S];
        const pQian = [sc.x, L.qianjinY, 0.025 * S];
        const pBridge = [sc.x, L.soundboxY, bridgeTipZ];
        const pTail = [sc.x, tailAnchorY, tailAnchorZ];
        makeStrutBetween(`erhu_string_${sc.tag}_up`, pPeg, pQian, rString, matSteel, { parent: animGroup, radialSeg: 6, embed: 0.004 * S, shadow: false });
        makeStrutBetween(`erhu_string_${sc.tag}_mid`, pQian, pBridge, rString, matSteel, { parent: animGroup, radialSeg: 6, embed: 0.003 * S, shadow: false });
        makeStrutBetween(`erhu_string_${sc.tag}_low`, pBridge, pTail, rString, matSteel, { parent: animGroup, radialSeg: 6, embed: 0.004 * S, shadow: false });
    }

    // 9. Optional Arched Bamboo Erhu Bow (Qingong)
    if (L.hasBow) {
        const bowPivot = markNamedPart(mountPivotAtLocal('bow_pivot', animGroup, [0, L.bowY, L.bowZ], {
            role: 'bow_motion', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 14], z: [-10, 10] }
        }));
        const bowOff = makeOffsetGroup(bowPivot, 'bow_rest_offset', { rot: [0, 0, 0.08] });

        const bowStickPts = [
            [-0.33 * S, 0.0, 0],
            [-0.16 * S, 0.044 * S, 0.006 * S],
            [0.02 * S, 0.056 * S, 0.008 * S],
            [0.20 * S, 0.042 * S, 0.006 * S],
            [0.37 * S, 0.0, 0]
        ];
        const bowStick = markNamedPart(makeMesh('erhu_bow_bamboo_stick', makeTaperedTube(bowStickPts, [0.0045 * S, 0.0055 * S, 0.0062 * S, 0.0068 * S, 0.0072 * S], lodSeg(16, 10), 8), matBamboo));
        const horsehairPts = [
            [-0.32 * S, -0.004 * S, 0.002 * S],
            [0.02 * S, -0.004 * S, 0.004 * S],
            [0.34 * S, -0.008 * S, 0.002 * S]
        ];
        const horsehair = makeMesh('erhu_bow_horsehair', makeTaperedTube(horsehairPts, 0.0042 * S, 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }), matIvory);
        const bowFrog = makeMesh('erhu_bow_frog', makeRoundedBox(0.044 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4), matWoodDark);
        bowFrog.position.set(0.355 * S, -0.005 * S, 0);
        const bowScrew = makeMesh('erhu_bow_tension_screw', makeLatheProfile([[0, 0], [0.007 * S, 0], [0.008 * S, 0.024 * S], [0, 0.026 * S]], 8), matBrass);
        bowScrew.rotation.z = -Math.PI * 0.5;
        bowScrew.position.set(0.375 * S, 0, 0);
        const bowTip = makeMesh('erhu_bow_tip_cap', makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4), matIvory);
        bowTip.position.set(-0.33 * S, -0.002 * S, 0);

        bowOff.add(bowStick, horsehair, bowFrog, bowScrew, bowTip);
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('label_anchor', animGroup, [0, L.topY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.neckBotY + L.neckLen * 0.42, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_erhu_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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