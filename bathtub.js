// Asset: bathtub | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted clawfoot spa bathtub with freestanding swan-neck faucet, articulated mixer lever, rear towel bar, and optional teak bath caddy.

export const meta = {
    id: 'bathtub',
    name: 'Clawfoot Spa Bathtub',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['spa_bathtub', 'faucet_lever', 'surface_placement'],
    sceneTags: ['bathtub', 'bathroom', 'spa', 'interior', 'furniture', 'porcelain', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'porcelain_brass', options: ['porcelain_brass', 'emerald_gold', 'obsidian_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.45, max: 1.85, step: 0.10 },
        hasBathCaddy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Porcelain & Brass Spa', values: { colorway: 'porcelain_brass', accentColor: '', tubLength: 1.65, hasBathCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Obsidian Tub', values: { colorway: 'obsidian_chrome', accentColor: '', tubLength: 1.45, hasBathCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Soaker', values: { colorway: 'emerald_gold', accentColor: '', tubLength: 1.85, hasBathCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Night Soak', values: { colorway: 'porcelain_brass', accentColor: '#FF9E2C', tubLength: 1.75, hasBathCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Emerald Basin', values: { colorway: 'emerald_gold', accentColor: '#00E5FF', tubLength: 1.55, hasBathCaddy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bathroom_vanity_sink', 'spa_towel_warmer_rack', 'bathroom_mirror_cabinet', 'wooden_bath_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['porcelain_brass', 'emerald_gold', 'obsidian_chrome'], 'porcelain_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubLength = clamp(options.tubLength, 1.45, 1.85, 1.65);
    const hasBathCaddy = options.hasBathCaddy !== undefined ? Boolean(options.hasBathCaddy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tubLength, hasBathCaddy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        porcelain_brass: {
            porcelain: '#F6F3EC', trim: '#D4A24C', hardware: '#D4A24C', wood: '#9C6B3F',
            cloth: '#EFE6D8', clothAccent: '#C98A6B', glass: '#C78A4E', sponge: '#D9B97A', glow: '#FF9E2C'
        },
        emerald_gold: {
            porcelain: '#2E6254', trim: '#DFB15B', hardware: '#DFB15B', wood: '#7A4F2B',
            cloth: '#F7F1E5', clothAccent: '#3B8C5A', glass: '#68B8A2', sponge: '#E2C285', glow: '#FFB84D'
        },
        obsidian_chrome: {
            porcelain: '#383E48', trim: '#B8C4D0', hardware: '#C4D0DC', wood: '#5A4A3F',
            cloth: '#D8DEE6', clothAccent: '#2F6FD6', glass: '#8FD3F4', sponge: '#C8B99B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.porcelain_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubL = tubLength * S;
    const tubD = 0.78 * S;
    const footH = 0.11 * S;
    const basinH = 0.48 * S;
    const rimY = footH + basinH;
    const faucetX = tubL * 0.5 + 0.095 * S;
    const faucetZ = -tubD * 0.16;
    const faucetTopY = rimY + 0.28 * S;

    const L = strictLayout({
        S, tubL, tubD, footH, basinH, rimY,
        halfL: tubL * 0.5, halfD: tubD * 0.5,
        innerFloorY: footH + 0.075 * S,
        faucetX, faucetZ, faucetTopY,
        rCol: 0.024 * S, rSpout: 0.015 * S, rBall: 0.026 * S,
        caddyW: 0.24 * S, caddyD: tubD + 0.05 * S, caddyH: 0.024 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matPorcelain = makeMat('mat_tub_porcelain', 'primary_surface', {
        color: pal.porcelain, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matHardware = makeMat('mat_tub_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_tub_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.85
    });
    const matWood = makeMat('mat_tub_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matCloth = makeMat('mat_tub_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matClothAccent = makeMat('mat_tub_cloth_accent', 'cloth_accent', {
        color: pal.clothAccent, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tub_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.76, depthWrite: false
    });
    const matSponge = makeMat('mat_tub_sponge', 'secondary_trim', {
        color: pal.sponge, roughness: 0.90, metalness: 0.0, microKind: 'cork'
    });
    const matGlow = makeMat('mat_tub_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matShowerFace = makeCanvasDecal('mat_shower_face', (ctx, w, h) => {
        ctx.fillStyle = '#B8C4D0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E7782';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#2E343E';
        for (const ring of [{ r: 0.14, n: 6 }, { r: 0.27, n: 12 }, { r: 0.37, n: 16 }]) {
            for (let i = 0; i < ring.n; i++) {
                const a = (i / ring.n) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(w * 0.5 + Math.cos(a) * w * ring.r, h * 0.5 + Math.sin(a) * h * ring.r, w * 0.022, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    const matSoapLabel = makeCanvasDecal('mat_soap_label', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#3B4A42';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOTANIC', w * 0.5, h * 0.44, w * 0.78);
        ctx.font = '28px sans-serif';
        ctx.fillStyle = '#7A5C3E';
        ctx.fillText('SPA WASH', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 256, height: 192, transparent: false, roughness: 0.72, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.porcelain_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tub_porcelain) matByName.mat_tub_porcelain.color.set(p.porcelain);
        if (matByName.mat_tub_hardware) matByName.mat_tub_hardware.color.set(p.hardware);
        if (matByName.mat_tub_trim) matByName.mat_tub_trim.color.set(p.trim);
        if (matByName.mat_tub_wood) matByName.mat_tub_wood.color.set(p.wood);
        if (matByName.mat_tub_cloth) matByName.mat_tub_cloth.color.set(p.cloth);
        if (matByName.mat_tub_cloth_accent) matByName.mat_tub_cloth_accent.color.set(p.clothAccent);
        if (matByName.mat_tub_glass) matByName.mat_tub_glass.color.set(p.glass);
        if (matByName.mat_tub_sponge) matByName.mat_tub_sponge.color.set(p.sponge);
        if (matByName.mat_tub_glow) {
            matByName.mat_tub_glow.color.set(g);
            setDayEmissive(matByName.mat_tub_glow, g, 0.24);
            setNightEmissive(matByName.mat_tub_glow, g, 1.60);
        }
    });

    // ---- 1. Primary Watertight Concave Bathtub Hull & Decorative Waist Trim ----
    const tubGroup = makeGroup('bathtub_body_group');
    animGroup.add(tubGroup);

    const hullPairs = [
        [0, L.footH],
        [0.58, L.footH + 0.004 * S],
        [0.74, L.footH + 0.028 * S],
        [0.85, L.footH + 0.13 * S],
        [0.92, L.footH + 0.27 * S],
        [0.97, L.footH + 0.39 * S],
        [1.00, L.rimY - 0.032 * S],
        [1.025, L.rimY - 0.008 * S],
        [1.005, L.rimY + 0.015 * S],
        [0.955, L.rimY + 0.020 * S],
        [0.905, L.rimY + 0.006 * S],
        [0.865, L.footH + 0.36 * S],
        [0.805, L.footH + 0.21 * S],
        [0.715, L.footH + 0.105 * S],
        [0.56, L.innerFloorY + 0.004 * S],
        [0, L.innerFloorY]
    ];
    const tubHullGeo = makeLatheProfile(hullPairs, lodSeg(32, 20), [L.halfL, 1.0, L.halfD], 42);
    const tubHull = markNamedPart(makeMesh('bathtub_hull', tubHullGeo, matPorcelain));
    tubGroup.add(tubHull);
    tubHullGeo.dispose();

    const waistPts = [];
    const waistSeg = lodSeg(32, 20);
    const waistY = L.footH + 0.27 * S;
    for (let i = 0; i < waistSeg; i++) {
        const a = (i / waistSeg) * Math.PI * 2;
        waistPts.push([Math.cos(a) * L.halfL * 0.928, waistY, Math.sin(a) * L.halfD * 0.928]);
    }
    const waistBand = markNamedPart(makeMesh('bathtub_waist_trim', makeTaperedTube(waistPts, 0.011 * S, waistSeg, 8, { closed: true, profile: 'd_trim' }), matTrim));
    tubGroup.add(waistBand);

    // Sculpted ergonomic bath pillow on -X head end (hero asymmetry)
    const pillowX = -L.halfL * 0.935;
    const pillowMain = markNamedPart(makeMesh('bathtub_head_pillow', makeRoundedBox(0.11 * S, 0.095 * S, 0.34 * S, 0.036 * S, 3, 2.2), matCloth));
    pillowMain.position.set(pillowX, L.rimY + 0.022 * S, 0);
    pillowMain.rotation.z = -0.32;
    const pillowBand = makeMesh('bathtub_pillow_band', makeRoundedBox(0.118 * S, 0.102 * S, 0.045 * S, 0.014 * S, 2, 2.3), matClothAccent);
    pillowBand.position.set(pillowX, L.rimY + 0.022 * S, 0);
    pillowBand.rotation.z = -0.32;
    tubGroup.add(pillowMain, pillowBand);

    // ---- 2. Four Sculpted Claw Feet + Under-Tub Brass Drain Plumbing ----
    const footBracketGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.095 * S, 0.024 * S, 2, smooth);
    const ballGeo = new THREE.SphereGeometry(L.rBall, 10, 8);
    const clawCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.005 * S], [0.038 * S, 0.024 * S], [0.022 * S, 0.044 * S], [0, 0.048 * S]], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'f' : 'b'}_${sz > 0 ? 'l' : 'r'}`;
            const fx = sx * L.halfL * 0.62;
            const fz = sz * L.halfD * 0.56;
            const fxOut = sx * L.halfL * 0.72;
            const fzOut = sz * L.halfD * 0.68;

            const bracket = makeMesh(`tub_foot_bracket_${tag}`, footBracketGeo, matHardware);
            bracket.position.set(fx, L.footH + 0.032 * S, fz);
            bracket.rotation.set(sz * 0.24, 0, -sx * 0.24);

            const legPts = [
                [fx, L.footH + 0.045 * S, fz],
                [fxOut * 0.96, L.footH * 0.62, fzOut * 0.96],
                [fxOut, L.rBall * 1.15, fzOut]
            ];
            const leg = markNamedPart(makeMesh(`tub_clawfoot_${tag}`, makeTaperedTube(legPts, [0.032 * S, 0.024 * S, 0.028 * S], 10, 8), matHardware));
            const clawCap = makeMesh(`tub_claw_pad_${tag}`, clawCapGeo, matHardware);
            clawCap.position.set(fxOut, 0.006 * S, fzOut);
            const ball = makeMesh(`tub_claw_ball_${tag}`, ballGeo, matTrim);
            ball.position.set(fxOut, L.rBall, fzOut);

            tubGroup.add(bracket, leg, clawCap, ball);
        }
    }
    footBracketGeo.dispose();
    ballGeo.dispose();
    clawCapGeo.dispose();

    // Under-tub drain trap + floor escutcheon
    const drainX = L.halfL * 0.36;
    const drainFlangeGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.014 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]], 12);
    const floorDrainFlange = makeMesh('tub_drain_floor_flange', drainFlangeGeo, matHardware);
    floorDrainFlange.position.set(drainX, 0, 0);
    const drainPipe = makeMesh('tub_drain_pipe', makeTaperedTube([
        [drainX, L.footH + 0.022 * S, 0],
        [drainX, L.footH * 0.45, 0],
        [drainX, 0.012 * S, 0]
    ], 0.020 * S, 8, 10), matHardware);
    tubGroup.add(floorDrainFlange, drainPipe);
    drainFlangeGeo.dispose();

    // Interior basin drain strainer, stopper, chain & overflow rosette
    const strainerGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.007 * S], [0.024 * S, 0.010 * S], [0, 0.010 * S]], 14);
    const drainStrainer = markNamedPart(makeMesh('tub_interior_drain', strainerGeo, matHardware));
    drainStrainer.position.set(drainX, L.innerFloorY + 0.002 * S, 0);
    const overflowPlate = makeMesh('tub_overflow_plate', strainerGeo, matHardware);
    overflowPlate.position.set(L.halfL * 0.84, L.footH + 0.33 * S, 0);
    overflowPlate.rotation.z = Math.PI * 0.5;
    const drainChain = makeMesh('tub_drain_chain', makeTaperedTube([
        [L.halfL * 0.83, L.footH + 0.32 * S, 0],
        [L.halfL * 0.72, L.footH + 0.16 * S, 0.025 * S],
        [drainX + 0.02 * S, L.innerFloorY + 0.014 * S, 0.015 * S]
    ], 0.004 * S, 12, 6), matTrim);
    tubGroup.add(drainStrainer, overflowPlate, drainChain);
    strainerGeo.dispose();

    // ---- 3. Rear (-Z) Mounted Brass Towel Bar & Draped Towel (Back 3/4 Detail) ----
    const barZ = -L.halfD * 0.94;
    const barY = L.footH + 0.31 * S;
    const barHalfW = L.halfL * 0.36;
    const rosetteGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ros = makeMesh(`rear_towel_rosette_${tag}`, rosetteGeo, matHardware);
        ros.position.set(sx * barHalfW, barY, barZ + 0.012 * S);
        ros.rotation.x = -Math.PI * 0.5;
        tubGroup.add(ros);
        makeStrutBetween(`rear_towel_standoff_${tag}`, [sx * barHalfW, barY, barZ + 0.01 * S], [sx * barHalfW, barY, barZ - 0.058 * S], 0.008 * S, matHardware, { parent: tubGroup, embed: 0.008 * S });
    }
    makeStrutBetween('rear_towel_rail', [-barHalfW - 0.02 * S, barY, barZ - 0.058 * S], [barHalfW + 0.02 * S, barY, barZ - 0.058 * S], 0.009 * S, matHardware, { parent: tubGroup, embed: 0.006 * S });
    const rearTowel = markNamedPart(makeMesh('rear_draped_towel', makeRoundedBox(barHalfW * 1.15, 0.22 * S, 0.032 * S, 0.012 * S, 2, 2.2), matCloth));
    rearTowel.position.set(-0.04 * S, barY - 0.095 * S, barZ - 0.062 * S);
    const rearTowelStripe = makeMesh('rear_towel_stripe', makeRoundedBox(barHalfW * 1.16, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.4), matClothAccent);
    rearTowelStripe.position.set(-0.04 * S, barY - 0.165 * S, barZ - 0.062 * S);
    tubGroup.add(rearTowel, rearTowelStripe);
    rosetteGeo.dispose();

    // ---- 4. Freestanding Swan-Neck Floor Faucet + Articulated lever_pivot + Hand Shower ----
    const faucetGroup = makeGroup('faucet_assembly_group');
    animGroup.add(faucetGroup);

    const baseColGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.068 * S, 0.020 * S], [0.042 * S, 0.048 * S],
        [L.rCol * 1.15, 0.075 * S], [L.rCol, L.faucetTopY - 0.12 * S],
        [L.rCol * 1.32, L.faucetTopY - 0.09 * S], [L.rCol * 1.32, L.faucetTopY - 0.03 * S],
        [L.rCol * 0.95, L.faucetTopY], [0, L.faucetTopY]
    ], 16);
    const faucetColumn = markNamedPart(makeMesh('faucet_standpipe', baseColGeo, matHardware));
    faucetColumn.position.set(L.faucetX, 0, L.faucetZ);
    faucetGroup.add(faucetColumn);
    baseColGeo.dispose();

    // Subtle glowing temperature indicator ring on the faucet body (localized night accent)
    const tempRingGeo = makeLatheProfile([
        [L.rCol * 1.30, 0], [L.rCol * 1.40, 0.004 * S], [L.rCol * 1.40, 0.014 * S], [L.rCol * 1.30, 0.018 * S]
    ], 16);
    const tempRing = markNamedPart(makeMesh('faucet_temp_ring', tempRingGeo, matGlow, false));
    tempRing.position.set(L.faucetX, L.faucetTopY - 0.082 * S, L.faucetZ);
    faucetGroup.add(tempRing);
    tempRingGeo.dispose();

    // Gooseneck filler spout arching cleanly over +X rim into the basin
    const spoutPts = [
        [L.faucetX, L.faucetTopY - 0.015 * S, L.faucetZ],
        [L.faucetX - 0.03 * S, L.faucetTopY + 0.11 * S, L.faucetZ + 0.02 * S],
        [L.faucetX - 0.14 * S, L.faucetTopY + 0.13 * S, L.faucetZ + 0.06 * S],
        [L.faucetX - 0.24 * S, L.faucetTopY + 0.04 * S, L.faucetZ + 0.09 * S],
        [L.faucetX - 0.26 * S, L.faucetTopY - 0.05 * S, L.faucetZ + 0.10 * S]
    ];
    const spoutMesh = markNamedPart(makeMesh('faucet_gooseneck_spout', makeTaperedTube(spoutPts, [L.rSpout * 1.15, L.rSpout, L.rSpout * 0.95, L.rSpout * 0.92, L.rSpout * 1.05], 18, 10), matHardware));
    const aeratorGeo = makeLatheProfile([[0, 0], [L.rSpout * 1.25, 0], [L.rSpout * 1.22, 0.022 * S], [0, 0.022 * S]], 12);
    const aerator = makeMesh('faucet_aerator', aeratorGeo, matTrim);
    aerator.position.set(L.faucetX - 0.26 * S, L.faucetTopY - 0.066 * S, L.faucetZ + 0.10 * S);
    faucetGroup.add(spoutMesh, aerator);
    aeratorGeo.dispose();

    // Articulated Mixer Lever (hinge_mechanism contract: zeroed pivot + makeOffsetGroup preview)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.faucetX, L.faucetTopY - 0.055 * S, L.faucetZ + L.rCol * 1.25], {
        role: 'faucet_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-45, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.68, 0, 0] });
    const leverHubGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.026 * S], [0, 0.026 * S]], 10);
    const leverHub = makeMesh('faucet_lever_hub', leverHubGeo, matTrim);
    leverHub.rotation.x = Math.PI * 0.5;
    const leverHandle = markNamedPart(makeMesh('faucet_lever_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.095 * S, 0.006 * S, 2, 2.5)), matHardware));
    leverHandle.position.set(0, 0, 0.052 * S);
    leverOff.add(leverHub, leverHandle);
    leverHubGeo.dispose();

    // Hand Shower Wand, Cradle Bracket & Draped Braided Hose
    const wandX = L.faucetX + 0.052 * S;
    const wandY = L.faucetTopY - 0.14 * S;
    const wandZ = L.faucetZ - 0.045 * S;
    makeStrutBetween('faucet_shower_cradle', [L.faucetX, wandY, L.faucetZ], [wandX, wandY, wandZ], 0.010 * S, matTrim, { parent: faucetGroup, embed: 0.008 * S });

    const wandHandleGeo = makeLatheProfile([
        [0, -0.09 * S], [0.013 * S, -0.09 * S], [0.015 * S, 0.02 * S],
        [0.020 * S, 0.08 * S], [0.046 * S, 0.125 * S], [0.046 * S, 0.142 * S], [0, 0.142 * S]
    ], 14);
    const showerWand = markNamedPart(makeMesh('faucet_shower_wand', wandHandleGeo, matHardware));
    showerWand.position.set(wandX, wandY + 0.02 * S, wandZ);
    showerWand.rotation.set(0.22, 0, -0.18);
    faucetGroup.add(showerWand);
    mountSurfaceDecal('shower_head_nozzles', showerWand, matShowerFace, [0.078 * S, 0.078 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.003 * S });
    wandHandleGeo.dispose();

    const hosePts = [
        [L.faucetX, L.faucetTopY - 0.24 * S, L.faucetZ - L.rCol * 0.9],
        [L.faucetX + 0.03 * S, L.footH + 0.12 * S, L.faucetZ - 0.08 * S],
        [wandX + 0.02 * S, L.footH + 0.10 * S, wandZ - 0.03 * S],
        [wandX + 0.012 * S, wandY - 0.065 * S, wandZ - 0.015 * S]
    ];
    const showerHose = makeMesh('faucet_shower_hose', makeTaperedTube(hosePts, 0.0075 * S, 16, 8), matTrim);
    faucetGroup.add(showerHose);

    // ---- 5. Optional Teak Spa Bath Caddy & Cozy Props (Structure Knob) ----
    if (hasBathCaddy) {
        const caddyX = -0.04 * S;
        const caddyY = L.rimY + 0.024 * S;

        const caddyPlank = markNamedPart(makeMesh('bath_caddy_tray', makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.022 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' }), matWood));
        caddyPlank.position.set(caddyX, caddyY, 0);
        animGroup.add(caddyPlank);

        for (const sz of [-1, 1]) {
            const stopBlock = makeMesh(`caddy_stop_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.caddyW * 0.72, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.4), matWood);
            stopBlock.position.set(caddyX, caddyY - 0.020 * S, sz * (L.halfD * 0.86));
            animGroup.add(stopBlock);
        }

        const traySurfaceY = caddyY + L.caddyH * 0.5 - 0.010 * S;

        // Aromatherapy Candle Jar + Warm Flame (glows in nightMode)
        const candleX = caddyX + 0.01 * S;
        const candleZ = -0.18 * S;
        const candleJarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.040 * S, 0.042 * S], [0.038 * S, 0.082 * S], [0.032 * S, 0.082 * S], [0.032 * S, 0.068 * S], [0, 0.068 * S]], 14);
        const candleJar = markNamedPart(makeMesh('caddy_candle_jar', candleJarGeo, matCloth));
        candleJar.position.set(candleX, traySurfaceY, candleZ);
        const flameGeo = makeLatheProfile([[0, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.024 * S], [0, 0.034 * S]], 8);
        const candleFlame = markNamedPart(makeMesh('caddy_candle_flame', flameGeo, matGlow, false));
        candleFlame.position.set(candleX, traySurfaceY + 0.070 * S, candleZ);
        animGroup.add(candleJar, candleFlame);
        candleJarGeo.dispose();
        flameGeo.dispose();

        // Amber Glass Soap Dispenser + Label Decal
        const bottleX = caddyX - 0.015 * S;
        const bottleZ = 0.02 * S;
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.016 * S], [0.038 * S, 0.115 * S],
            [0.016 * S, 0.138 * S], [0.016 * S, 0.155 * S], [0, 0.155 * S]
        ], 14);
        const soapBottle = markNamedPart(makeMesh('caddy_soap_bottle', bottleGeo, matGlass));
        soapBottle.position.set(bottleX, traySurfaceY, bottleZ);
        soapBottle.rotation.y = (rand() - 0.5) * 0.25;
        const soapPump = makeMesh('caddy_soap_pump', makeRoundedBox(0.018 * S, 0.026 * S, 0.046 * S, 0.005 * S, 1, 2.4), matHardware);
        soapPump.position.set(bottleX, traySurfaceY + 0.165 * S, bottleZ + 0.010 * S);
        animGroup.add(soapBottle, soapPump);
        mountSurfaceDecal('soap_bottle_label', soapBottle, matSoapLabel, [0.050 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.004 * S, conformToSurface: 'auto' });
        bottleGeo.dispose();

        // Rolled Spa Towel + Sea Sponge
        const rollX = caddyX + 0.015 * S;
        const rollZ = 0.20 * S;
        const towelRollGeo = makeLatheProfile([[0, -0.075 * S], [0.038 * S, -0.075 * S], [0.042 * S, 0], [0.038 * S, 0.075 * S], [0, 0.075 * S]], 12);
        const towelRoll = markNamedPart(makeMesh('caddy_rolled_towel', towelRollGeo, matCloth));
        towelRoll.position.set(rollX, traySurfaceY + 0.038 * S, rollZ);
        towelRoll.rotation.set(0, 0.06, Math.PI * 0.5);
        const towelRibbon = makeMesh('caddy_towel_ribbon', makeRoundedBox(0.024 * S, 0.086 * S, 0.086 * S, 0.014 * S, 2, 2.3), matClothAccent);
        towelRibbon.position.set(rollX, traySurfaceY + 0.038 * S, rollZ);
        const sponge = makeMesh('caddy_sea_sponge', makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 42 }), matSponge);
        sponge.position.set(caddyX + 0.055 * S, traySurfaceY + 0.024 * S, -0.08 * S);
        animGroup.add(towelRoll, towelRibbon, sponge);
        towelRollGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.005 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('top_stack', animGroup, [-0.04 * S, hasBathCaddy ? L.rimY + 0.036 * S : L.rimY + 0.020 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.halfL * 0.52, L.rimY + 0.020 * S, -L.halfD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(tubGroup, { name: 'col_bathtub_hull', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(faucetGroup, { name: 'col_bathtub_faucet', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}