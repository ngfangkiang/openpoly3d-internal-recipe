// Asset: modular_railway_viaduct_arch | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// 6.0m grid-locked modular railway viaduct arch with stone piers, voussoir vault, ballast, sleepers, steel I-rails, and optional parapets/lanterns.

export const meta = {
    id: 'modular_railway_viaduct_arch',
    name: 'Modular Railway Viaduct Arch',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'railway_viaduct'],
    sceneTags: ['railway', 'viaduct', 'arch', 'bridge', 'track', 'modular', 'train', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_stone', options: ['heritage_stone', 'victorian_brick', 'alpine_concrete'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.2, max: 4.8, step: 0.2 },
        sleeperCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 14, step: 2 },
        hasParapetAndLamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Heritage Stone Viaduct', values: { colorway: 'heritage_stone', accentColor: '', archHeight: 4.0, sleeperCount: 10, hasParapetAndLamps: true, nightMode: false } },
        compact_min: { label: 'Low Concrete Span', values: { colorway: 'alpine_concrete', accentColor: '', archHeight: 3.2, sleeperCount: 8, hasParapetAndLamps: false, nightMode: false } },
        grand_max: { label: 'Grand Victorian Brick', values: { colorway: 'victorian_brick', accentColor: '', archHeight: 4.8, sleeperCount: 14, hasParapetAndLamps: true, nightMode: false } },
        night_or_state: { label: 'Night Signal Viaduct', values: { colorway: 'heritage_stone', accentColor: '#FF9E2C', archHeight: 4.0, sleeperCount: 12, hasParapetAndLamps: true, nightMode: true } },
        alt_silhouette: { label: 'Open Brick Express', values: { colorway: 'victorian_brick', accentColor: '#00E5FF', archHeight: 3.6, sleeperCount: 10, hasParapetAndLamps: false, nightMode: false } }
    },
    relatedAssets: ['modular_railway_viaduct_pier_junction', 'modular_railway_switch_turnout', 'modular_railway_tunnel_portal', 'vintage_steam_locomotive'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_stone', 'victorian_brick', 'alpine_concrete'], 'heritage_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 3.2, 4.8, 4.0);
    const sleeperCount = clampInt(options.sleeperCount, 8, 14, 10);
    const hasParapetAndLamps = options.hasParapetAndLamps !== undefined ? Boolean(options.hasParapetAndLamps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, sleeperCount, hasParapetAndLamps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_stone: { stone: '#8B8982', trim: '#A6A298', ballast: '#5E5B57', sleeper: '#6E4C30', iron: '#3A414A', rail: '#BCC6D1', glow: '#FF9E2C', plaqueBg: '#2A3038' },
        victorian_brick: { stone: '#8E4B3B', trim: '#B9A995', ballast: '#55514D', sleeper: '#5C3C24', iron: '#31363E', rail: '#C0CAD4', glow: '#FF9E2C', plaqueBg: '#2F2320' },
        alpine_concrete: { stone: '#989FA8', trim: '#BAC2CC', ballast: '#62666B', sleeper: '#7A7E84', iron: '#3E4650', rail: '#C5CFD9', glow: '#00E5FF', plaqueBg: '#252C34' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_stone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckH = 0.34;
    const deckBotY = archHeight - deckH;
    const rArch = 1.88;
    const archRise = Math.min(1.88, deckBotY - 0.42 - 0.88);
    const springY = deckBotY - 0.42 - archRise;
    const ballastH = 0.18;
    const sleeperH = 0.12;
    const railH = 0.15;
    const railTopY = archHeight + ballastH + sleeperH - 0.02 + 0.02 + railH;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        archHeight,
        deckW: 4.60,
        deckH,
        deckBotY,
        archW: 4.18,
        spandrelW: 4.10,
        pierLenZ: 1.12,
        rArch,
        archRise,
        springY,
        ballastW: 2.74,
        ballastH,
        sleeperW: 2.20,
        sleeperH,
        sleeperD: 0.21,
        railHalfGauge: 0.72,
        railH,
        railTopY,
        parapetW: 0.28,
        parapetH: 0.86,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_viaduct_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_viaduct_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matBallast = makeMat('mat_ballast_gravel', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.01,
        microTexture: true, microKind: 'stone'
    });
    const matSleeper = makeMat('mat_sleeper_wood', 'wood_natural', {
        color: pal.sleeper, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRail = makeMat('mat_steel_rail', 'metal_hardware', {
        color: pal.rail, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_viaduct_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F3EFE6';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIADUCT 04', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SPAN 6.0M · LINE A', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_stone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_viaduct_stone) matByName.mat_viaduct_stone.color.set(p.stone);
        if (matByName.mat_viaduct_trim) matByName.mat_viaduct_trim.color.set(p.trim);
        if (matByName.mat_ballast_gravel) matByName.mat_ballast_gravel.color.set(p.ballast);
        if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.sleeper);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_steel_rail) matByName.mat_steel_rail.color.set(p.rail);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // 1. Structural Piers at z = ±3.0 (flat Z seams for flush modular tiling)
    const pierColliders = [];
    const pierH = L.deckBotY;
    const plinthH = 0.42;
    const impostH = 0.22;
    const pierGeo = makeRoundedBox(L.archW, pierH, L.pierLenZ, 0.024, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
    const plinthGeo = makeRoundedBox(L.archW + 0.28, plinthH, L.pierLenZ + 0.14, 0.026, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
    const impostGeo = makeRoundedBox(L.archW + 0.20, impostH, L.pierLenZ + 0.12, 0.020, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
    const pilasterGeo = makeRoundedBox(0.14, pierH - plinthH - 0.12, 0.46, 0.016, { segments: 1, smoothness: L.smoothness });

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'entry' : 'exit';
        const pierZ = sgn * (L.halfSnap - L.pierLenZ * 0.5);
        const pier = markNamedPart(makeMesh(`viaduct_pier_${tag}`, pierGeo, matStone));
        pier.position.set(0, pierH * 0.5, pierZ);
        animGroup.add(pier);
        pierColliders.push(pier);

        const plinthZ = sgn * (L.halfSnap - (L.pierLenZ + 0.14) * 0.5);
        const plinth = makeMesh(`viaduct_plinth_${tag}`, plinthGeo, matTrim);
        plinth.position.set(0, plinthH * 0.5, plinthZ);
        animGroup.add(plinth);

        const impostZ = sgn * (L.halfSnap - (L.pierLenZ + 0.12) * 0.5);
        const impost = makeMesh(`viaduct_impost_${tag}`, impostGeo, matTrim);
        impost.position.set(0, L.springY - impostH * 0.45, impostZ);
        animGroup.add(impost);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const pil = makeMesh(`viaduct_pilaster_${tag}_${xTag}`, pilasterGeo, matTrim);
            pil.position.set(xSgn * (L.archW * 0.5 + 0.05), plinthH + (pierH - plinthH - 0.12) * 0.5, sgn * (L.halfSnap - 0.44));
            animGroup.add(pil);
        }
    }
    pierGeo.dispose(); plinthGeo.dispose(); impostGeo.dispose(); pilasterGeo.dispose();

    // 2. Sculpted Arch Spandrel Wall & Barrel Vault Soffit
    const spandrelHalfZ = L.rArch + 0.16;
    const spandrelTopY = L.deckBotY + 0.02;
    const spandrelPts = [
        [L.rArch, L.springY],
        [spandrelHalfZ, L.springY],
        [spandrelHalfZ, spandrelTopY],
        [-spandrelHalfZ, spandrelTopY],
        [-spandrelHalfZ, L.springY],
        [-L.rArch, L.springY]
    ];
    const archSegs = 16;
    for (let i = 1; i < archSegs; i++) {
        const ang = Math.PI * (1 - i / archSegs);
        spandrelPts.push([Math.cos(ang) * L.rArch, L.springY + Math.sin(ang) * L.archRise]);
    }
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.spandrelW, 0.014, { axis: 'x', bevelSegments: 2, creaseDeg: 42 });
    const spandrel = markNamedPart(makeMesh('viaduct_arch_spandrel', spandrelGeo, matStone));
    animGroup.add(spandrel);

    // Voussoir arch stones & oversized central keystone on both facades (+X and -X)
    const voussoirCount = 11;
    const vGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.34, 0.28, 0.016, 1, L.smoothness));
    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.44, 0.36, 0.020, 1, L.smoothness));
    const ribGeo = makeRoundedBox(L.spandrelW - 0.28, 0.10, 0.16, 0.012, 1, L.smoothness);
    for (let i = 0; i < voussoirCount; i++) {
        const ang = Math.PI * (0.08 + 0.84 * (i / (voussoirCount - 1)));
        const isKey = i === Math.floor(voussoirCount / 2);
        const rOff = isKey ? 0.17 : 0.13;
        const vz = Math.cos(ang) * (L.rArch + rOff);
        const vy = L.springY + Math.sin(ang) * (L.archRise + rOff);
        const rotX = Math.PI * 0.5 - ang;

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const vMesh = makeMesh(`arch_voussoir_${xTag}_${i + 1}`, isKey ? keyGeo : vGeo, matTrim);
            vMesh.position.set(xSgn * (L.spandrelW * 0.5 + (isKey ? 0.04 : 0.02)), vy, vz);
            vMesh.rotation.x = rotX;
            animGroup.add(vMesh);
        }

        if (i % 2 === 1) {
            const rib = makeMesh(`arch_vault_rib_${i}`, ribGeo, matTrim);
            rib.position.set(0, L.springY + Math.sin(ang) * (L.archRise + 0.03), Math.cos(ang) * (L.rArch + 0.03));
            rib.rotation.x = rotX;
            animGroup.add(rib);
        }
    }
    vGeo.dispose(); keyGeo.dispose(); ribGeo.dispose();

    // 3. Stepped Cornice Stringcourse & Main Deck Slab (flush Z seams)
    const stringcourse = makeMesh('viaduct_stringcourse', makeRoundedBox(L.archW + 0.24, 0.14, L.snap, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }), matTrim);
    stringcourse.position.set(0, L.deckBotY + 0.05, 0);
    animGroup.add(stringcourse);

    const deckSlab = markNamedPart(makeMesh('viaduct_deck_slab', makeRoundedBox(L.deckW, L.deckH - 0.10, L.snap, 0.020, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }), matStone));
    deckSlab.position.set(0, L.archHeight - (L.deckH - 0.10) * 0.5, 0);
    animGroup.add(deckSlab);

    // Under-cornice stone corbel brackets along both sides
    const corbelGeo = makeRoundedBox(0.18, 0.18, 0.22, 0.016, 1, L.smoothness);
    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        for (const cz of [-2.4, -1.2, 0, 1.2, 2.4]) {
            const corbel = makeMesh(`viaduct_corbel_${xTag}_${cz}`, corbelGeo, matTrim);
            corbel.position.set(xSgn * (L.archW * 0.5 + 0.08), L.deckBotY - 0.08, cz);
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    // Recessed deck walkway drains & expansion joint strips
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.44, 0.04, 0.034, 0.006, { upAxis: '+y' });
    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const drain = markNamedPart(makeMesh(`viaduct_deck_drain_${xTag}`, drainGeo, matIron));
        drain.position.set(xSgn * 1.72, L.archHeight - 0.016, xSgn * 1.45);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const expJointGeo = makeRoundedBox(L.deckW - 0.56, 0.024, 0.08, 0.005, 1, 2.6);
    for (const zSgn of [-1, 1]) {
        const ej = makeMesh(`viaduct_expansion_joint_${zSgn < 0 ? 'entry' : 'exit'}`, expJointGeo, matIron);
        ej.position.set(0, L.archHeight + 0.008, zSgn * (L.halfSnap - 0.06));
        animGroup.add(ej);
    }
    expJointGeo.dispose();

    // 4. Trapezoidal Gravel Ballast Bed, Sleepers, Tie-Plates & Steel I-Beam Rails
    const ballast = markNamedPart(makeMesh('viaduct_ballast_bed', makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.028, { segments: 1, smoothness: 2.35, taper: 0.84, flatAxes: ['z'] }), matBallast));
    ballast.position.set(0, L.archHeight + L.ballastH * 0.5, 0);
    animGroup.add(ballast);

    const sleeperY = L.archHeight + L.ballastH + L.sleeperH * 0.5 - 0.02;
    const tiePlateY = sleeperY + L.sleeperH * 0.5 + 0.01;
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.012, 1, 2.5);
    const tiePlateGeo = makeRoundedBox(0.22, 0.024, 0.24, 0.004, 1, 2.6);
    for (let i = 0; i < sleeperCount; i++) {
        const sz = -L.halfSnap + (i + 0.5) * (L.snap / sleeperCount);
        const sleeper = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(0, sleeperY, sz);
        animGroup.add(sleeper);

        for (const xSgn of [-1, 1]) {
            const tp = makeMesh(`rail_tieplate_${i + 1}_${xSgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matIron);
            tp.position.set(xSgn * L.railHalfGauge, tiePlateY, sz);
            animGroup.add(tp);
        }
    }
    sleeperGeo.dispose(); tiePlateGeo.dispose();

    const railBaseY = tiePlateY + 0.01;
    const railFootGeo = makeRoundedBox(0.13, 0.032, L.snap, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railWebGeo = makeRoundedBox(0.042, 0.074, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.052, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const fishplateGeo = makeRoundedBox(0.024, 0.064, 0.34, 0.004, 1, 2.6);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const rx = xSgn * L.railHalfGauge;
        const foot = makeMesh(`steel_rail_foot_${xTag}`, railFootGeo, matIron);
        foot.position.set(rx, railBaseY + 0.016, 0);
        animGroup.add(foot);

        const web = makeMesh(`steel_rail_web_${xTag}`, railWebGeo, matIron);
        web.position.set(rx, railBaseY + 0.065, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`steel_rail_head_${xTag}`, railHeadGeo, matRail));
        head.position.set(rx, railBaseY + 0.124, 0);
        animGroup.add(head);

        for (const zSgn of [-1, 1]) {
            const fp = makeMesh(`rail_fishplate_${xTag}_${zSgn < 0 ? 'entry' : 'exit'}`, fishplateGeo, matIron);
            fp.position.set(rx + xSgn * 0.034, railBaseY + 0.066, zSgn * (L.halfSnap - 0.22));
            animGroup.add(fp);
        }
    }
    railFootGeo.dispose(); railWebGeo.dispose(); railHeadGeo.dispose(); fishplateGeo.dispose();

    // 5. Optional Stone Parapets, Maintenance Refuge, Plaque, Safety Railings & Signal Lanterns
    const deckColliders = [deckSlab];
    const plaqueHost = markNamedPart(makeMesh('viaduct_plaque_frame', makeRoundedBox(0.08, 0.42, 0.84, 0.012, 1, L.smoothness), matIron));
    plaqueHost.position.set(L.spandrelW * 0.5 + 0.03, L.deckBotY - 0.26, 0);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('viaduct_plaque_decal', plaqueHost, matPlaque, [0.74, 0.34], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    if (hasParapetAndLamps) {
        const parapetGeo = makeRoundedBox(L.parapetW, L.parapetH, L.snap, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
        const copingGeo = makeRoundedBox(L.parapetW + 0.08, 0.10, L.snap, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
        const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045, 0.045, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
        const stanchionGeo = makeRoundedBox(0.05, 0.30, 0.05, 0.008, 1, 2.6);
        const lampPostGeo = makeRoundedBox(0.08, 1.32, 0.08, 0.014, 1, 2.6);
        const lampArmGeo = makeRoundedBox(0.38, 0.06, 0.06, 0.010, 1, 2.6);
        const lampHoodGeo = makeRoundedBox(0.24, 0.10, 0.24, 0.018, { segments: 1, smoothness: 2.5, taper: 0.55 });
        const lampCoreGeo = makeRoundedBox(0.15, 0.20, 0.15, 0.020, 1, 2.5);

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const px = xSgn * (L.deckW * 0.5 - L.parapetW * 0.5 - 0.02);

            const parapet = markNamedPart(makeMesh(`viaduct_parapet_${xTag}`, parapetGeo, matStone));
            parapet.position.set(px, L.archHeight + L.parapetH * 0.5 - 0.02, 0);
            animGroup.add(parapet);
            deckColliders.push(parapet);

            const copingY = L.archHeight + L.parapetH + 0.03;
            const coping = makeMesh(`viaduct_coping_${xTag}`, copingGeo, matTrim);
            coping.position.set(px, copingY, 0);
            animGroup.add(coping);

            for (const sz of [-2.2, 0, 2.2]) {
                const st = makeMesh(`parapet_stanchion_${xTag}_${sz}`, stanchionGeo, matIron);
                st.position.set(px, copingY + 0.16, sz);
                animGroup.add(st);
            }
            const topRail = markNamedPart(makeMesh(`parapet_handrail_${xTag}`, railBarGeo, matIron));
            topRail.position.set(px, copingY + 0.28, 0);
            animGroup.add(topRail);

            // Staggered asymmetric trackside viaduct lanterns (+X front, -X back)
            const lz = xSgn > 0 ? 1.85 : -1.85;
            const post = markNamedPart(makeMesh(`viaduct_lamp_post_${xTag}`, lampPostGeo, matIron));
            post.position.set(px, copingY + 0.64, lz);
            animGroup.add(post);

            const arm = makeMesh(`viaduct_lamp_arm_${xTag}`, lampArmGeo, matIron);
            arm.position.set(px - xSgn * 0.16, copingY + 1.24, lz);
            animGroup.add(arm);

            const hood = makeMesh(`viaduct_lamp_hood_${xTag}`, lampHoodGeo, matIron);
            hood.position.set(px - xSgn * 0.30, copingY + 1.18, lz);
            animGroup.add(hood);

            const core = markNamedPart(makeMesh(`viaduct_lamp_core_${xTag}`, lampCoreGeo, matGlow, false));
            core.position.set(px - xSgn * 0.30, copingY + 1.05, lz);
            animGroup.add(core);
        }

        // Under-arch navigation beacon lamps on pier imposts
        const navBoxGeo = makeRoundedBox(0.14, 0.14, 0.12, 0.016, 1, 2.5);
        const navLensGeo = makeRoundedBox(0.09, 0.09, 0.06, 0.012, 1, 2.5);
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const zAnchor = xSgn > 0 ? 1.84 : -1.84;
            const nb = makeMesh(`arch_nav_housing_${xTag}`, navBoxGeo, matIron);
            nb.position.set(xSgn * (L.archW * 0.5 + 0.06), L.springY - 0.06, zAnchor);
            animGroup.add(nb);

            const nl = makeMesh(`arch_nav_beacon_${xTag}`, navLensGeo, matGlow, false);
            nl.position.set(xSgn * (L.archW * 0.5 + 0.12), L.springY - 0.06, zAnchor);
            animGroup.add(nl);
        }

        parapetGeo.dispose(); copingGeo.dispose(); railBarGeo.dispose(); stanchionGeo.dispose();
        lampPostGeo.dispose(); lampArmGeo.dispose(); lampHoodGeo.dispose(); lampCoreGeo.dispose();
        navBoxGeo.dispose(); navLensGeo.dispose();
    }

    // 6. Standard Modular Sockets & Split Architecture Colliders (open arch clearance underneath)
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckColliders, { name: 'col_viaduct_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierColliders[0], { name: 'col_pier_entry', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierColliders[1], { name: 'col_pier_exit', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}