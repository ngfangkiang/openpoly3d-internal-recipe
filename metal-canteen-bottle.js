// Asset: metal_canteen_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'metal_canteen_bottle',
    name: 'Metal Canteen Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_hydration', 'survival_gear'],
    sceneTags: ['canteen', 'bottle', 'metal', 'survival', 'ranger', 'camping', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'brushed_steel', 'desert_sand', 'expedition_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasLeatherHarness: { type: 'boolean', group: 'structure', default: true },
        hasNestedCup: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Canteen', values: { colorway: 'olive_drab', accentColor: '', bodyHeight: 1.0, hasLeatherHarness: true, hasNestedCup: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Pocket Flask', values: { colorway: 'brushed_steel', accentColor: '', bodyHeight: 0.85, hasLeatherHarness: false, hasNestedCup: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Expedition Desert Canteen', values: { colorway: 'desert_sand', accentColor: '', bodyHeight: 1.15, hasLeatherHarness: true, hasNestedCup: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Patrol Tritium', values: { colorway: 'expedition_blue', accentColor: '#00E5FF', bodyHeight: 1.05, hasLeatherHarness: true, hasNestedCup: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Harnessed Trail Flask', values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', bodyHeight: 0.95, hasLeatherHarness: true, hasNestedCup: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['camp_mess_tin', 'ranger_leather_satchel', 'brass_pocket_compass', 'emergency_flare_tube'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'brushed_steel', 'desert_sand', 'expedition_blue'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.85, 1.18, 1.0);
    const hasLeatherHarness = options.hasLeatherHarness !== undefined ? Boolean(options.hasLeatherHarness) : true;
    const hasNestedCup = options.hasNestedCup !== undefined ? Boolean(options.hasNestedCup) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasLeatherHarness, hasNestedCup, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        olive_drab: { body: '#4B5E42', steel: '#B6C2CE', leather: '#6B4226', cap: '#383F47', brass: '#D4A24C', glow: '#39FF9E', crest: '#E8DFC5' },
        brushed_steel: { body: '#9EABB8', steel: '#C2CDD8', leather: '#5A3620', cap: '#323842', brass: '#CFA049', glow: '#00E5FF', crest: '#2F3640' },
        desert_sand: { body: '#C7AE82', steel: '#B4BEC8', leather: '#734728', cap: '#463F38', brass: '#D9A74E', glow: '#FF9E2C', crest: '#4A3623' },
        expedition_blue: { body: '#365C8A', steel: '#BDC9D6', leather: '#5C3924', cap: '#2E3540', brass: '#DFB054', glow: '#00E5FF', crest: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseYVal = hasNestedCup ? 0.012 * S : 0.0;
    const bodyHVal = 0.275 * bodyHeight * S;
    const rXVal = 0.132 * S;
    const rZVal = 0.078 * S;
    const L = strictLayout({
        S,
        baseY: baseYVal,
        bodyH: bodyHVal,
        rX: rXVal,
        rZ: rZVal,
        zRatio: rZVal / rXVal,
        neckH: 0.064 * S,
        rNeck: 0.036 * S,
        capH: 0.042 * S,
        rCap: 0.044 * S,
        cupH: 0.104 * bodyHeight * S,
        cupClear: 0.008 * S,
        strapClear: 0.006 * S,
        rCompass: 0.030 * S
    });

    const matBody = makeMat('mat_canteen_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.28,
        hdrMetalness: 0.56,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSteel = makeMat('mat_canteen_steel', 'secondary_trim', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_canteen_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_canteen_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather',
        weathering: 'subtle'
    });
    const matCap = makeMat('mat_canteen_cap', 'secondary_trim', {
        color: pal.cap,
        roughness: 0.72,
        metalness: 0.08,
        microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_canteen_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_canteen_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#2B323B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();

        ctx.strokeStyle = pal.crest;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.56, cy + rad * 0.24);
        ctx.lineTo(cx - rad * 0.14, cy - rad * 0.34);
        ctx.lineTo(cx + rad * 0.10, cy - rad * 0.02);
        ctx.lineTo(cx + rad * 0.28, cy - rad * 0.24);
        ctx.lineTo(cx + rad * 0.56, cy + rad * 0.24);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.crest;
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1.0L FIELD', cx, cy + rad * 0.54, rad * 1.35);
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.20 });

    const matCompassDecal = makeCanvasDecal('mat_canteen_compass_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.strokeStyle = i % 2 === 0 ? '#EEF5FB' : '#8A96A4';
            ctx.lineWidth = i % 2 === 0 ? w * 0.022 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#E04848';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.16, cy);
        ctx.lineTo(cx - rad * 0.16, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#DDE5EE';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx + rad * 0.16, cy);
        ctx.lineTo(cx - rad * 0.16, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canteen_body) matByName.mat_canteen_body.color.set(p.body);
        if (matByName.mat_canteen_steel) matByName.mat_canteen_steel.color.set(p.steel);
        if (matByName.mat_canteen_leather) matByName.mat_canteen_leather.color.set(p.leather);
        if (matByName.mat_canteen_cap) matByName.mat_canteen_cap.color.set(p.cap);
        if (matByName.mat_canteen_brass) matByName.mat_canteen_brass.color.set(p.brass);
        if (matByName.mat_canteen_glow) {
            matByName.mat_canteen_glow.color.set(g);
            setDayEmissive(matByName.mat_canteen_glow, g, 0.25);
            setNightEmissive(matByName.mat_canteen_glow, g, 1.45);
        }
    });

    const bodyStations = [
        [0.0, L.rX * 0.74],
        [0.08, L.rX * 0.92],
        [0.24, L.rX * 1.00],
        [0.64, L.rX * 1.00],
        [0.80, L.rX * 0.90],
        [0.92, L.rX * 0.64],
        [1.00, L.rNeck * 1.18]
    ];

    const evalBodyR = (yWorld) => {
        const u = Math.max(0, Math.min(1, (yWorld - L.baseY) / L.bodyH));
        for (let i = 0; i < bodyStations.length - 1; i++) {
            const [u0, r0] = bodyStations[i];
            const [u1, r1] = bodyStations[i + 1];
            if (u <= u1) {
                const t = (u - u0) / Math.max(1e-5, u1 - u0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck * 1.18;
    };

    const evalSurfaceXZ = (yWorld, angRad, extraOff = 0) => {
        const cupAdd = (hasNestedCup && yWorld <= L.cupH + 0.008 * S) ? L.cupClear : 0;
        const rx = evalBodyR(yWorld) + cupAdd + extraOff;
        const rz = evalBodyR(yWorld) * L.zRatio + cupAdd + extraOff;
        return [Math.cos(angRad) * rx, yWorld, Math.sin(angRad) * rz];
    };

    const bodyProfile = [
        [0, L.baseY],
        ...bodyStations.map(([u, r]) => [r, L.baseY + u * L.bodyH]),
        [0, L.baseY + L.bodyH]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyProfile, 24, [1, 1, L.zRatio]));
    const bodyMesh = markNamedPart(makeMesh('canteen_body', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    for (const [si, sgn] of [-1, 1].entries()) {
        const seamPts = [];
        const yStart = hasNestedCup ? L.cupH + 0.006 * S : L.baseY + L.bodyH * 0.12;
        const yEnd = L.baseY + L.bodyH * 0.90;
        for (let k = 0; k <= 8; k++) {
            const y = yStart + (k / 8) * (yEnd - yStart);
            const r = evalBodyR(y) + 0.002 * S;
            seamPts.push([sgn * r, y, 0]);
        }
        const seamGeo = makeTaperedTube(seamPts, 0.0055 * S, 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`canteen_side_weld_${si === 0 ? 'r' : 'l'}`, seamGeo, matSteel));
        seamGeo.dispose();
    }

    const shoulderY = L.baseY + L.bodyH * 0.78;
    const shoulderBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalBodyR(shoulderY) - 0.002 * S, shoulderY - 0.006 * S],
        [evalBodyR(shoulderY) + 0.004 * S, shoulderY],
        [evalBodyR(shoulderY) - 0.002 * S, shoulderY + 0.006 * S]
    ], 24, [1, 1, L.zRatio]));
    animGroup.add(makeMesh('canteen_shoulder_bead', shoulderBeadGeo, matSteel));
    shoulderBeadGeo.dispose();

    const neckBaseY = L.baseY + L.bodyH - 0.012 * S;
    const neckTopY = L.baseY + L.bodyH + L.neckH;
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckBaseY],
        [L.rNeck * 1.32, neckBaseY],
        [L.rNeck * 1.24, L.baseY + L.bodyH + 0.010 * S],
        [L.rNeck * 0.98, L.baseY + L.bodyH + 0.018 * S],
        [L.rNeck * 0.98, neckTopY - 0.008 * S],
        [L.rNeck * 1.12, neckTopY],
        [0, neckTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canteen_neck_assembly', neckGeo, matSteel)));
    neckGeo.dispose();

    const collarY = L.baseY + L.bodyH + 0.024 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, collarY - 0.009 * S],
        [L.rNeck * 1.26, collarY - 0.007 * S],
        [L.rNeck * 1.26, collarY + 0.007 * S],
        [L.rNeck * 0.96, collarY + 0.009 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canteen_neck_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const capBotY = neckTopY - 0.014 * S;
    const capTopY = capBotY + L.capH;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capBotY],
        [L.rCap, capBotY],
        [L.rCap * 1.03, capBotY + L.capH * 0.18],
        [L.rCap * 1.03, capTopY - L.capH * 0.24],
        [L.rCap * 0.86, capTopY],
        [0, capTopY + 0.004 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('canteen_screw_cap', capGeo, matCap)));
    capGeo.dispose();

    const knurlGeo = makeRoundedBox(0.007 * S, L.capH * 0.62, 0.008 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const rib = makeMesh(`canteen_cap_knurl_${i + 1}`, knurlGeo, matCap);
        rib.position.set(Math.cos(ang) * (L.rCap * 1.01), capBotY + L.capH * 0.48, Math.sin(ang) * (L.rCap * 1.01));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    knurlGeo.dispose();

    const bailPts = [
        [-0.015 * S, capTopY - 0.004 * S, 0],
        [-0.019 * S, capTopY + 0.016 * S, 0],
        [0, capTopY + 0.024 * S, 0],
        [0.019 * S, capTopY + 0.016 * S, 0],
        [0.015 * S, capTopY - 0.004 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 12, 8);
    animGroup.add(markNamedPart(makeMesh('canteen_cap_bail', bailGeo, matBrass)));
    bailGeo.dispose();

    const chainLugGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.3);
    const chainLug = makeMesh('canteen_chain_lug', chainLugGeo, matBrass);
    chainLug.position.set(L.rNeck * 1.24, collarY, 0);
    animGroup.add(chainLug);
    chainLugGeo.dispose();

    const chainPts = [
        [0.018 * S, capTopY + 0.012 * S, 0],
        [L.rCap + 0.022 * S, capTopY - 0.004 * S, 0.008 * S],
        [L.rCap + 0.028 * S, neckTopY - 0.012 * S, 0.010 * S],
        [L.rNeck * 1.30, collarY + 0.002 * S, 0.003 * S]
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.0038 * S, 14, 6);
    animGroup.add(markNamedPart(makeMesh('canteen_retention_chain', chainGeo, matBrass)));
    chainGeo.dispose();

    const badgeY = L.baseY + L.bodyH * 0.54;
    const badgeZ = evalBodyR(badgeY) * L.zRatio + 0.002 * S;
    const badgePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [0.038 * S, -0.006 * S], [0.040 * S, 0.004 * S], [0.034 * S, 0.006 * S], [0, 0.006 * S]
    ], 18));
    const badgePlate = markNamedPart(makeMesh('canteen_front_emblem', badgePlateGeo, matBrass));
    badgePlate.position.set(0, badgeY, badgeZ);
    badgePlate.rotation.x = Math.PI * 0.5;
    animGroup.add(badgePlate);
    badgePlateGeo.dispose();

    mountSurfaceDecal('canteen_badge_decal', badgePlate, matBadgeDecal, [0.064 * S, 0.064 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035 * S
    });

    const glowStripGeo = makeRoundedBox(0.012 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.3);
    const glowY = L.baseY + L.bodyH * 0.72;
    const glowStrip = makeMesh('canteen_tritium_indicator', glowStripGeo, matGlow);
    glowStrip.position.set(-L.rX * 0.44, glowY, evalBodyR(glowY) * L.zRatio + 0.002 * S);
    glowStrip.rotation.z = 0.22;
    animGroup.add(glowStrip);
    glowStripGeo.dispose();

    const backPlateY = L.baseY + L.bodyH * 0.62;
    const backPlateZ = -(evalBodyR(backPlateY) * L.zRatio + 0.002 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.042 * S, 0.008 * S, 0.003 * S, 1, 2.4));
    const backPlate = makeMesh('canteen_back_spec_plate', backPlateGeo, matSteel);
    backPlate.position.set(0, backPlateY, backPlateZ);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    if (hasNestedCup) {
        const cupStations = [
            [0.0, L.rX * 0.76 + L.cupClear],
            [0.10, L.rX * 0.93 + L.cupClear],
            [0.45, L.rX * 1.00 + L.cupClear],
            [0.94, L.rX * 1.00 + L.cupClear],
            [1.00, L.rX * 1.04 + L.cupClear]
        ];
        const cupProfile = [
            [0, 0],
            ...cupStations.map(([u, r]) => [r, u * L.cupH]),
            [L.rX * 0.96 + L.cupClear, L.cupH],
            [L.rX * 0.95, L.cupH - 0.010 * S],
            [0, 0.010 * S]
        ];
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, 24, [1, 1, L.zRatio]));
        animGroup.add(markNamedPart(makeMesh('canteen_nested_cup', cupGeo, matSteel)));
        cupGeo.dispose();

        const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.014 * S, 0.003 * S, 1, 2.3));
        const cupBackZ = -(L.rZ + L.cupClear + 0.003 * S);
        const hingeBracket = makeMesh('cup_handle_bracket', hingeBracketGeo, matSteel);
        hingeBracket.position.set(0, L.cupH * 0.52, cupBackZ);
        animGroup.add(hingeBracket);
        hingeBracketGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [ri, ry] of [L.cupH * 0.36, L.cupH * 0.68].entries()) {
            const riv = makeMesh(`cup_bracket_rivet_${ri + 1}`, rivetGeo, matBrass);
            riv.position.set(0, ry, cupBackZ - 0.006 * S);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        for (const [hi, sgn] of [-1, 1].entries()) {
            const hPts = [
                [sgn * 0.018 * S, L.cupH * 0.70, cupBackZ - 0.004 * S],
                [sgn * (L.rX * 0.56), L.cupH * 0.72, cupBackZ - 0.014 * S],
                [sgn * (L.rX * 0.88), L.cupH * 0.64, -L.rZ * 0.78 - L.cupClear],
                [sgn * (L.rX * 0.88), L.cupH * 0.36, -L.rZ * 0.78 - L.cupClear],
                [sgn * (L.rX * 0.56), L.cupH * 0.28, cupBackZ - 0.014 * S],
                [sgn * 0.018 * S, L.cupH * 0.30, cupBackZ - 0.004 * S]
            ];
            const hGeo = makeTaperedTube(hPts, 0.0048 * S, 14, 6);
            animGroup.add(markNamedPart(makeMesh(`cup_butterfly_handle_${hi === 0 ? 'r' : 'l'}`, hGeo, matSteel)));
            hGeo.dispose();
        }
    } else {
        const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rX * 0.78, 0],
            [L.rX * 0.88, 0.018 * S],
            [L.rX * 0.84, 0.024 * S],
            [0, 0.012 * S]
        ], 22, [1, 1, L.zRatio]));
        animGroup.add(makeMesh('canteen_base_bumper', bumperGeo, matCap));
        bumperGeo.dispose();
    }

    if (hasLeatherHarness) {
        const beltY = L.baseY + L.bodyH * 0.42;
        const beltPts = [];
        for (let i = 0; i <= 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            beltPts.push(evalSurfaceXZ(beltY, ang, L.strapClear));
        }
        const beltGeo = makeTaperedTube(beltPts, 0.012 * S, 26, 6, { profile: 'strap', closed: true });
        animGroup.add(markNamedPart(makeMesh('harness_waist_belt', beltGeo, matLeather)));
        beltGeo.dispose();

        const upperBeltY = L.baseY + L.bodyH * 0.74;
        const upperBeltPts = [];
        for (let i = 0; i <= 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            upperBeltPts.push(evalSurfaceXZ(upperBeltY, ang, L.strapClear));
        }
        const upperBeltGeo = makeTaperedTube(upperBeltPts, 0.009 * S, 24, 6, { profile: 'strap', closed: true });
        animGroup.add(makeMesh('harness_shoulder_band', upperBeltGeo, matLeather));
        upperBeltGeo.dispose();

        for (const [si, sgn] of [-1, 1].entries()) {
            const vPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = beltY + (k / 6) * (upperBeltY - beltY);
                const ang = Math.PI * 0.5 - sgn * 0.48;
                vPts.push(evalSurfaceXZ(y, ang, L.strapClear + 0.003 * S));
            }
            const vGeoF = makeTaperedTube(vPts, 0.0085 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`harness_front_strap_${si === 0 ? 'r' : 'l'}`, vGeoF, matLeather));
            vGeoF.dispose();

            const bPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = beltY + (k / 6) * (upperBeltY - beltY);
                const ang = -Math.PI * 0.5 + sgn * 0.48;
                bPts.push(evalSurfaceXZ(y, ang, L.strapClear + 0.003 * S));
            }
            const vGeoB = makeTaperedTube(bPts, 0.0085 * S, 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`harness_back_strap_${si === 0 ? 'r' : 'l'}`, vGeoB, matLeather));
            vGeoB.dispose();
        }

        const buckleZ = evalBodyR(beltY) * L.zRatio + L.strapClear + 0.007 * S;
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        const buckleMesh = markNamedPart(makeMesh('harness_front_buckle', buckleGeo, matBrass));
        buckleMesh.position.set(0, beltY, buckleZ);
        animGroup.add(buckleMesh);
        buckleGeo.dispose();

        const dRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14);
        for (const [di, sgn] of [-1, 1].entries()) {
            const dRing = makeMesh(`harness_d_ring_${di === 0 ? 'r' : 'l'}`, dRingGeo, matBrass);
            dRing.position.set(sgn * (evalBodyR(beltY) + L.strapClear + 0.012 * S), beltY, 0);
            dRing.rotation.y = Math.PI * 0.5;
            animGroup.add(dRing);
        }
        dRingGeo.dispose();

        const sideLoopPts = [
            [-(evalBodyR(upperBeltY) + L.strapClear + 0.006 * S), upperBeltY, 0],
            [-(L.rX + 0.032 * S), (upperBeltY + beltY) * 0.54, -0.010 * S],
            [-(evalBodyR(beltY) + L.strapClear + 0.012 * S), beltY, 0]
        ];
        const sideLoopGeo = makeTaperedTube(sideLoopPts, 0.008 * S, 12, 6, { profile: 'strap' });
        animGroup.add(markNamedPart(makeMesh('harness_side_carry_loop', sideLoopGeo, matLeather)));
        sideLoopGeo.dispose();

        const compassY = L.baseY + L.bodyH * 0.62;
        const compassPos = evalSurfaceXZ(compassY, Math.PI * 0.5 - 0.52, L.strapClear + 0.014 * S);
        const compassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [L.rCompass, -0.008 * S], [L.rCompass * 1.04, 0.004 * S],
            [L.rCompass * 0.90, 0.008 * S], [0, 0.008 * S]
        ], 18));
        const compassMesh = markNamedPart(makeMesh('harness_hanging_compass', compassGeo, matBrass));
        compassMesh.position.set(compassPos[0], compassPos[1], compassPos[2]);
        compassMesh.rotation.set(Math.PI * 0.5, 0, -0.45);
        animGroup.add(compassMesh);
        compassGeo.dispose();

        mountSurfaceDecal('harness_compass_dial', compassMesh, matCompassDecal, [L.rCompass * 1.72, L.rCompass * 1.72], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.003 * S
        });

        const compassPipGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);
        const compassPip = makeMesh('compass_tritium_pip', compassPipGeo, matGlow);
        compassPip.position.set(compassPos[0], compassPos[1] + L.rCompass * 0.72, compassPos[2] + 0.008 * S);
        animGroup.add(compassPip);
        compassPipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_canteen_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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