// Asset: stacked_neon_noodle_bar_megablock | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Stacked neon noodle-bar megablock with recessed ground counter, cantilevered capsule floors, and 512px neon signage.
export const meta = {
    id: 'stacked_neon_noodle_bar_megablock',
    name: 'Stacked Neon Noodle-Bar Megablock',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'neon_signage', 'equippable_sockets'],
    sceneTags: ['cyberpunk', 'noodle_bar', 'ramen', 'megablock', 'neon', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cyber', options: ['neon_cyber', 'shinjuku_amber', 'kowloon_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.2 },
        hasSkySignAndVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Neo-Cyber Noodle Block',
            values: { colorway: 'neon_cyber', accentColor: '', floors: 3, footprintWidth: 4.8, hasSkySignAndVents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Alley Ramen Stall',
            values: { colorway: 'shinjuku_amber', accentColor: '', floors: 2, footprintWidth: 4.2, hasSkySignAndVents: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand 4-Tier Megablock',
            values: { colorway: 'neon_cyber', accentColor: '', floors: 4, footprintWidth: 5.4, hasSkySignAndVents: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Midnight Neon District',
            values: { colorway: 'neon_cyber', accentColor: '#FF3B6B', floors: 3, footprintWidth: 5.0, hasSkySignAndVents: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Kowloon Jade High-Stack',
            values: { colorway: 'kowloon_jade', accentColor: '#00E5FF', floors: 4, footprintWidth: 4.4, hasSkySignAndVents: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: [
        'cyber_hover_delivery_scooter',
        'cyber_street_vending_kiosk',
        'cyber_alley_neon_archway',
        'cyber_ramen_chef_bot'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cyber', 'shinjuku_amber', 'kowloon_jade'], 'neon_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 2, 4, 3);
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasSkySignAndVents = options.hasSkySignAndVents !== undefined ? Boolean(options.hasSkySignAndVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasSkySignAndVents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neon_cyber: {
            concrete: '#5E6673',
            trimDark: '#2E3440',
            metal: '#A6B4C2',
            wood: '#9C6B3F',
            awning: '#C93B4B',
            glass: '#7FD6F7',
            neonMain: '#FF3B6B',
            neonSub: '#00E5FF',
            warmGlow: '#FF9E2C',
            asphalt: '#2C313A'
        },
        shinjuku_amber: {
            concrete: '#696560',
            trimDark: '#302D2B',
            metal: '#BFA988',
            wood: '#8A562E',
            awning: '#B84A2A',
            glass: '#9CD8D4',
            neonMain: '#FF9E2C',
            neonSub: '#FF4B4B',
            warmGlow: '#FFD166',
            asphalt: '#2E2F34'
        },
        kowloon_jade: {
            concrete: '#586E6B',
            trimDark: '#273538',
            metal: '#B8C4D0',
            wood: '#94663C',
            awning: '#2B7A69',
            glass: '#88E8D8',
            neonMain: '#00E5FF',
            neonSub: '#FF6B6B',
            warmGlow: '#FFB84D',
            asphalt: '#293236'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_cyber;
    const mainNeonHex = resolveHex(accentColor, pal.neonMain);

    const L = strictLayout({
        S,
        floors,
        hasSkySignAndVents: hasSkySignAndVents ? 1 : 0,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.26 * S,
        plinthD: 5.35 * S,
        curbH: 0.14 * S,
        baseW: footprintWidth * S,
        baseH: 2.55 * S,
        baseD: 3.75 * S,
        slabH: 0.22 * S,
        podH: 1.98 * S,
        podD: 3.35 * S,
        roofParapetH: 0.36 * S
    });

    const matAsphalt = makeMat('mat_mb_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_mb_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrimDark = makeMat('mat_mb_trim_dark', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.50, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_mb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matWood = makeMat('mat_mb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matAwning = makeMat('mat_mb_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_mb_ceramic', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.34, metalness: 0.04
    });
    const matGlass = makeMat('mat_mb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.66, depthWrite: false
    });
    const matNeonMain = makeMat('mat_mb_neon_main', 'emissive_core', {
        color: mainNeonHex, roughness: 0.14, metalness: 0.08,
        emissive: mainNeonHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: mainNeonHex, dayEmissiveIntensity: 0.38,
        nightEmissive: mainNeonHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matNeonSub = makeMat('mat_mb_neon_sub', 'emissive_core', {
        color: pal.neonSub, roughness: 0.16, metalness: 0.06,
        emissive: pal.neonSub, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: pal.neonSub, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.neonSub, nightEmissiveIntensity: 1.55
    });
    const matWarmGlow = makeMat('mat_mb_warm_glow', 'emissive_core', {
        color: pal.warmGlow, roughness: 0.18, metalness: 0.04,
        emissive: pal.warmGlow, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.warmGlow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.warmGlow, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cyber;
        const mHex = rHex(applied.accentColor, p.neonMain);
        if (matByName.mat_mb_asphalt) matByName.mat_mb_asphalt.color.set(p.asphalt);
        if (matByName.mat_mb_concrete) matByName.mat_mb_concrete.color.set(p.concrete);
        if (matByName.mat_mb_trim_dark) matByName.mat_mb_trim_dark.color.set(p.trimDark);
        if (matByName.mat_mb_metal) matByName.mat_mb_metal.color.set(p.metal);
        if (matByName.mat_mb_wood) matByName.mat_mb_wood.color.set(p.wood);
        if (matByName.mat_mb_awning) matByName.mat_mb_awning.color.set(p.awning);
        if (matByName.mat_mb_glass) matByName.mat_mb_glass.color.set(p.glass);
        if (matByName.mat_mb_neon_main) {
            matByName.mat_mb_neon_main.color.set(mHex);
            setDayEmissive(matByName.mat_mb_neon_main, mHex, 0.38);
            setNightEmissive(matByName.mat_mb_neon_main, mHex, 1.75);
        }
        if (matByName.mat_mb_neon_sub) {
            matByName.mat_mb_neon_sub.color.set(p.neonSub);
            setDayEmissive(matByName.mat_mb_neon_sub, p.neonSub, 0.32);
            setNightEmissive(matByName.mat_mb_neon_sub, p.neonSub, 1.55);
        }
        if (matByName.mat_mb_warm_glow) {
            matByName.mat_mb_warm_glow.color.set(p.warmGlow);
            setDayEmissive(matByName.mat_mb_warm_glow, p.warmGlow, 0.28);
            setNightEmissive(matByName.mat_mb_warm_glow, p.warmGlow, 1.45);
        }
    });

    const baseGroup = makeGroup('megablock_base_group');
    const upperGroup = makeGroup('megablock_upper_group');
    animGroup.add(baseGroup, upperGroup);

    const plinth = markNamedPart(makeMesh(
        'megablock_plinth_asphalt',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4),
        matAsphalt
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const curbW = L.plinthW - 0.28 * S;
    const curbD = L.plinthD - 0.28 * S;
    const curb = makeMesh(
        'megablock_sidewalk_curb',
        makeRoundedBox(curbW, L.curbH, curbD, 0.04 * S, 2, 2.5),
        matConcrete
    );
    curb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.02 * S, 0);
    baseGroup.add(curb);

    const floor0Y = L.plinthH + L.curbH - 0.03 * S;
    const baseBody = markNamedPart(makeMesh(
        'noodle_bar_ground_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.08 * S, 2, 2.45, 0.96)),
        matConcrete
    ));
    baseBody.position.set(0, floor0Y + L.baseH * 0.5, -0.15 * S);
    baseGroup.add(baseBody);

    const baseZCenter = -0.15 * S;
    const baseFrontZ = baseZCenter + L.baseD * 0.5;
    const baseBackZ = baseZCenter - L.baseD * 0.5;

    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.baseH + 0.06 * S, 0.32 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`ground_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matTrimDark);
            col.position.set(sx * (L.baseW * 0.48), floor0Y + L.baseH * 0.5, baseZCenter + sz * (L.baseD * 0.48));
            baseGroup.add(col);
        }
    }
    colGeo.dispose();

    const bayW = L.baseW * 0.68;
    const bayH = 1.72 * S;
    const bayD = 0.62 * S;
    const servingBay = markNamedPart(makeMesh(
        'noodle_bar_serving_bay',
        makeRecessedPanel(bayW, bayH, bayD, 0.14 * S, 0.44 * S, 0.03 * S),
        matTrimDark
    ));
    servingBay.position.set(-0.22 * S, floor0Y + bayH * 0.5 + 0.14 * S, baseFrontZ + 0.08 * S);
    baseGroup.add(servingBay);

    const kitchenBackdrop = makeMesh(
        'noodle_kitchen_glow_panel',
        makeRoundedBox(bayW - 0.34 * S, bayH - 0.34 * S, 0.08 * S, 0.02 * S, 1, 2.5),
        matWarmGlow,
        false
    );
    kitchenBackdrop.position.set(-0.22 * S, floor0Y + bayH * 0.5 + 0.14 * S, baseFrontZ + 0.02 * S);
    baseGroup.add(kitchenBackdrop);

    const counterW = bayW + 0.24 * S;
    const counterY = floor0Y + 0.94 * S;
    const counter = markNamedPart(makeMesh(
        'noodle_bar_wood_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(counterW, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.4)),
        matWood
    ));
    counter.position.set(-0.22 * S, counterY, baseFrontZ + 0.38 * S);
    baseGroup.add(counter);

    for (const bx of [-0.38, 0, 0.38]) {
        makeStrutBetween(
            `counter_bracket_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`,
            [-0.22 * S + bx * counterW, floor0Y + 0.42 * S, baseFrontZ + 0.16 * S],
            [-0.22 * S + bx * counterW, counterY - 0.04 * S, baseFrontZ + 0.62 * S],
            0.036 * S,
            matMetal,
            { parent: baseGroup, embed: 0.03 * S }
        );
    }

    const rBowl = 0.11 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0],
        [rBowl * 0.55, 0],
        [rBowl * 0.62, 0.025 * S],
        [rBowl * 1.0, 0.095 * S],
        [rBowl * 0.88, 0.105 * S],
        [rBowl * 0.65, 0.055 * S],
        [0, 0.052 * S]
    ], 12);
    for (let bi = 0; bi < 3; bi++) {
        const bx = -0.22 * S + (bi - 1) * (counterW * 0.28);
        const bowl = makeMesh(`counter_ramen_bowl_${bi + 1}`, bowlGeo, matCeramic);
        bowl.position.set(bx, counterY + 0.065 * S, baseFrontZ + 0.42 * S + (rand() - 0.5) * 0.04 * S);
        baseGroup.add(bowl);
    }
    bowlGeo.dispose();

    const rStool = 0.18 * S;
    const stoolSeatGeo = makeLatheProfile([
        [0, 0],
        [rStool * 0.92, 0.01 * S],
        [rStool, 0.045 * S],
        [rStool * 0.94, 0.08 * S],
        [0, 0.085 * S]
    ], 12);
    const stoolPedGeo = makeLatheProfile([
        [0, 0],
        [rStool * 0.78, 0],
        [rStool * 0.68, 0.04 * S],
        [0.048 * S, 0.08 * S],
        [0.045 * S, 0.54 * S],
        [0, 0.55 * S]
    ], 10);
    const stoolZ = Math.min(curbD * 0.5 - rStool - 0.12 * S, baseFrontZ + 0.84 * S);
    for (let si = 0; si < 3; si++) {
        const sx = -0.22 * S + (si - 1) * (counterW * 0.30);
        const ped = makeMesh(`counter_stool_ped_${si + 1}`, stoolPedGeo, matMetal);
        ped.position.set(sx, floor0Y - 0.01 * S, stoolZ);
        const seat = makeMesh(`counter_stool_seat_${si + 1}`, stoolSeatGeo, matAwning);
        seat.position.set(sx, floor0Y + 0.52 * S, stoolZ);
        baseGroup.add(ped, seat);
    }
    stoolSeatGeo.dispose();
    stoolPedGeo.dispose();

    const awning = markNamedPart(makeMesh(
        'noodle_bar_front_awning',
        makeRoundedBox(counterW + 0.30 * S, 0.12 * S, 0.94 * S, 0.03 * S, 2, 2.4),
        matAwning
    ));
    awning.position.set(-0.22 * S, floor0Y + bayH + 0.24 * S, baseFrontZ + 0.44 * S);
    awning.rotation.x = 0.24;
    baseGroup.add(awning);

    const norenGeo = makeRoundedBox((bayW * 0.21), 0.42 * S, 0.04 * S, 0.014 * S, 1, 2.4);
    for (let ni = 0; ni < 4; ni++) {
        const nx = -0.22 * S + (ni - 1.5) * (bayW * 0.24);
        const noren = makeMesh(`noodle_noren_cloth_${ni + 1}`, norenGeo, matAwning);
        noren.position.set(nx, floor0Y + bayH - 0.08 * S, baseFrontZ + 0.42 * S);
        noren.rotation.x = 0.05 + (rand() - 0.5) * 0.04;
        baseGroup.add(noren);
    }
    norenGeo.dispose();

    const rLantern = 0.13 * S;
    const lanternGeo = makeLatheProfile([
        [0, 0],
        [rLantern * 0.45, 0.01 * S],
        [rLantern, 0.11 * S],
        [rLantern, 0.23 * S],
        [rLantern * 0.45, 0.33 * S],
        [0, 0.34 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const lx = -0.22 * S + sgn * (counterW * 0.46);
        const lz = baseFrontZ + 0.72 * S;
        const lantern = makeMesh(`noodle_lantern_${sgn > 0 ? 'l' : 'r'}`, lanternGeo, matWarmGlow, false);
        lantern.position.set(lx, floor0Y + bayH - 0.32 * S, lz);
        baseGroup.add(lantern);
        makeStrutBetween(
            `noodle_lantern_rod_${sgn > 0 ? 'l' : 'r'}`,
            [lx, floor0Y + bayH + 0.12 * S, lz],
            [lx, floor0Y + bayH - 0.02 * S, lz],
            0.014 * S,
            matMetal,
            { parent: baseGroup, embed: 0.02 * S }
        );
    }
    lanternGeo.dispose();

    const marqueeBoard = markNamedPart(makeMesh(
        'noodle_front_marquee_box',
        bakeConvexEdgeHighlight(makeRoundedBox(counterW + 0.12 * S, 0.56 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
        matTrimDark
    ));
    marqueeBoard.position.set(-0.22 * S, floor0Y + L.baseH - 0.22 * S, baseFrontZ + 0.18 * S);
    baseGroup.add(marqueeBoard);

    const matMarqueeDecal = makeCanvasDecal('mat_mb_marquee_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = mainNeonHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.neonSub;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.warmGlow;
        ctx2d.beginPath();
        ctx2d.arc(88, h * 0.54, 34, 0, Math.PI);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NEO NOODLE 24H', w * 0.58, h * 0.52, w * 0.68);
    }, {
        width: 512, height: 160, roughness: 0.22, metalness: 0.12,
        dayEmissive: mainNeonHex, dayEmissiveIntensity: 0.35,
        nightEmissive: mainNeonHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    mountSurfaceDecal('noodle_marquee_graphic', marqueeBoard, matMarqueeDecal, [counterW - 0.04 * S, 0.44 * S], {
        face: '+z', surfaceOffset: 0.014 * S, parent: baseGroup
    });

    const sideKiosk = makeMesh(
        'noodle_side_order_kiosk',
        makeRecessedPanel(0.28 * S, 1.38 * S, 1.05 * S, 0.10 * S, 0.16 * S, 0.02 * S, { upAxis: '-x' }),
        matTrimDark
    );
    sideKiosk.position.set(-(L.baseW * 0.5) - 0.04 * S, floor0Y + 1.02 * S, baseZCenter + 0.45 * S);
    baseGroup.add(sideKiosk);

    const matKioskDecal = makeCanvasDecal('mat_mb_kiosk_grid', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#161B26', primaryColor: pal.neonSub, accentColor: mainNeonHex
        });
    }, {
        width: 512, height: 512, roughness: 0.20, metalness: 0.10,
        dayEmissive: pal.neonSub, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.neonSub, nightEmissiveIntensity: 1.30
    });
    mountSurfaceDecal('noodle_kiosk_screen', sideKiosk, matKioskDecal, [0.76 * S, 0.96 * S], {
        face: '-x', insideRecess: true, surfaceOffset: 0.012 * S, parent: baseGroup
    });

    const backDoor = makeMesh(
        'megablock_rear_service_door',
        makeRecessedPanel(1.12 * S, 1.88 * S, 0.28 * S, 0.10 * S, 0.18 * S, 0.02 * S, { upAxis: '-z' }),
        matTrimDark
    );
    backDoor.position.set(0.68 * S, floor0Y + 0.94 * S, baseBackZ - 0.04 * S);
    baseGroup.add(backDoor);

    const utilityBox = makeMesh(
        'megablock_rear_transformer',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 1.08 * S, 0.64 * S, 0.05 * S, 2, 2.5)),
        matMetal
    );
    utilityBox.position.set(-0.95 * S, floor0Y + 0.54 * S, Math.max(-(curbD * 0.5) + 0.42 * S, baseBackZ - 0.34 * S));
    baseGroup.add(utilityBox);

    const bollardGeo = makeRoundedBox(0.24 * S, 0.62 * S, 0.24 * S, 0.05 * S, 1, 2.5);
    const bollardZ = curbD * 0.5 - 0.22 * S;
    for (const sx of [-1, 1]) {
        const bol = makeMesh(`street_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matTrimDark);
        bol.position.set(sx * (curbW * 0.42), floor0Y + 0.30 * S, bollardZ);
        baseGroup.add(bol);
        const cap = makeMesh(`street_bollard_light_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.5), matNeonSub, false);
        cap.position.set(sx * (curbW * 0.42), floor0Y + 0.62 * S, bollardZ);
        baseGroup.add(cap);
    }
    bollardGeo.dispose();

    const acGeo = makeRoundedBox(0.66 * S, 0.50 * S, 0.38 * S, 0.04 * S, 1, 2.5);
    const acFanGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0, 0.04 * S]], 10);
    acFanGeo.rotateX(Math.PI * 0.5);

    let cursorY = floor0Y + L.baseH - 0.02 * S;
    let topPodW = L.baseW * 0.88;
    let topPodD = L.podD;
    let topPodX = 0;

    for (let fi = 1; fi < L.floors; fi++) {
        const stepShrink = 1 - fi * 0.055;
        const podW = L.baseW * stepShrink;
        const podD = L.podD * (1 - (fi - 1) * 0.04);
        const offsetX = (fi % 2 === 1 ? 0.26 : -0.22) * S;
        const offsetZ = baseZCenter + (fi % 2 === 1 ? 0.06 : -0.06) * S;

        const slabW = Math.max(podW, topPodW) + 0.24 * S;
        const slabD = Math.max(podD, topPodD) + 0.24 * S;
        const slab = makeMesh(
            `megablock_transfer_slab_${fi}`,
            bakeConvexEdgeHighlight(makeRoundedBox(slabW, L.slabH, slabD, 0.05 * S, 2, 2.5)),
            matTrimDark
        );
        slab.position.set(offsetX * 0.5, cursorY + L.slabH * 0.5, offsetZ);
        upperGroup.add(slab);

        const podBaseY = cursorY + L.slabH - 0.02 * S;
        const pod = markNamedPart(makeMesh(
            `megablock_capsule_floor_${fi}`,
            bakeConvexEdgeHighlight(makeRoundedBox(podW, L.podH, podD, 0.10 * S, 2, 2.45, 0.96)),
            matConcrete
        ));
        pod.position.set(offsetX, podBaseY + L.podH * 0.5, offsetZ);
        upperGroup.add(pod);

        const podFrontZ = offsetZ + podD * 0.5;
        const podBackZ = offsetZ - podD * 0.5;
        const winBayW = podW * 0.64;
        const winBay = makeMesh(
            `floor_${fi}_front_window_bay`,
            makeRecessedPanel(winBayW, 0.98 * S, 0.26 * S, 0.10 * S, 0.16 * S, 0.02 * S),
            matTrimDark
        );
        winBay.position.set(offsetX, podBaseY + L.podH * 0.54, podFrontZ + 0.04 * S);
        upperGroup.add(winBay);

        const winGlass = makeMesh(
            `floor_${fi}_front_glass`,
            makeRoundedBox(winBayW - 0.24 * S, 0.74 * S, 0.06 * S, 0.015 * S, 1, 2.5),
            fi % 2 === 1 ? matGlass : matWarmGlow,
            false
        );
        winGlass.position.set(offsetX, podBaseY + L.podH * 0.54, podFrontZ + 0.02 * S);
        upperGroup.add(winGlass);

        const neonStripGeo = makeTaperedTube(
            [
                [offsetX - winBayW * 0.52, podBaseY + L.podH * 0.84, podFrontZ + 0.16 * S],
                [offsetX + winBayW * 0.52, podBaseY + L.podH * 0.84, podFrontZ + 0.16 * S]
            ],
            0.036 * S,
            8,
            8
        );
        upperGroup.add(makeMesh(`floor_${fi}_neon_strip`, neonStripGeo, fi % 2 === 1 ? matNeonMain : matNeonSub, false));
        neonStripGeo.dispose();

        const backWin = makeMesh(
            `floor_${fi}_back_window`,
            makeRecessedPanel(podW * 0.48, 0.78 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '-z' }),
            matTrimDark
        );
        backWin.position.set(offsetX - 0.20 * S, podBaseY + L.podH * 0.56, podBackZ - 0.03 * S);
        upperGroup.add(backWin);

        const acSideSign = fi % 2 === 1 ? -1 : 1;
        const acUnit = makeMesh(`floor_${fi}_ac_unit`, acGeo, matMetal);
        acUnit.position.set(offsetX + acSideSign * (podW * 0.5 + 0.16 * S), podBaseY + L.podH * 0.42, offsetZ + 0.28 * S);
        acUnit.rotation.y = acSideSign * Math.PI * 0.5;
        const acFan = makeMesh(`floor_${fi}_ac_fan`, acFanGeo, matTrimDark);
        acFan.position.set(offsetX + acSideSign * (podW * 0.5 + 0.35 * S), podBaseY + L.podH * 0.42, offsetZ + 0.28 * S);
        acFan.rotation.y = acSideSign * Math.PI * 0.5;
        upperGroup.add(acUnit, acFan);

        cursorY = podBaseY + L.podH - 0.02 * S;
        topPodW = podW;
        topPodD = podD;
        topPodX = offsetX;
    }
    acGeo.dispose();
    acFanGeo.dispose();

    const roofDeckY = cursorY;
    const roofCap = markNamedPart(makeMesh(
        'megablock_roof_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(topPodW + 0.26 * S, 0.24 * S, topPodD + 0.26 * S, 0.05 * S, 2, 2.5)),
        matTrimDark
    ));
    roofCap.position.set(topPodX, roofDeckY + 0.12 * S, baseZCenter);
    upperGroup.add(roofCap);

    const roofSurfaceY = roofDeckY + 0.22 * S;
    const parapetWalls = [
        [0, baseZCenter + topPodD * 0.5 + 0.04 * S, topPodW + 0.18 * S, 0.14 * S],
        [0, baseZCenter - topPodD * 0.5 - 0.04 * S, topPodW + 0.18 * S, 0.14 * S],
        [-(topPodW * 0.5 + 0.04 * S), baseZCenter, 0.14 * S, topPodD - 0.10 * S],
        [(topPodW * 0.5 + 0.04 * S), baseZCenter, 0.14 * S, topPodD - 0.10 * S]
    ];
    for (const [idx, [px, pz, pw, pd]] of parapetWalls.entries()) {
        const pwMesh = makeMesh(`roof_parapet_${idx + 1}`, makeRoundedBox(pw, L.roofParapetH, pd, 0.03 * S, 1, 2.5), matConcrete);
        pwMesh.position.set(topPodX + px, roofSurfaceY + L.roofParapetH * 0.5 - 0.02 * S, pz);
        upperGroup.add(pwMesh);
    }

    const rTower = 0.48 * S;
    const towerX = topPodX - topPodW * 0.26;
    const towerZ = baseZCenter - topPodD * 0.20;
    const tankGeo = makeLatheProfile([
        [0, 0],
        [rTower * 0.96, 0.02 * S],
        [rTower, 0.10 * S],
        [rTower, 0.96 * S],
        [rTower * 1.04, 1.02 * S],
        [0.08 * S, 1.32 * S],
        [0, 1.34 * S]
    ], 14);
    const waterTower = markNamedPart(makeMesh('roof_water_tower', tankGeo, matMetal));
    waterTower.position.set(towerX, roofSurfaceY + 0.58 * S, towerZ);
    upperGroup.add(waterTower);
    tankGeo.dispose();

    for (const [lx, lz] of [[-0.30, -0.30], [0.30, -0.30], [-0.30, 0.30], [0.30, 0.30]]) {
        makeStrutBetween(
            `water_tower_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`,
            [towerX + lx * 1.15 * S, roofSurfaceY - 0.02 * S, towerZ + lz * 1.15 * S],
            [towerX + lx * 0.85 * S, roofSurfaceY + 0.64 * S, towerZ + lz * 0.85 * S],
            0.042 * S,
            matTrimDark,
            { parent: upperGroup, embed: 0.02 * S }
        );
    }

    const roofHatch = makeMesh(
        'roof_access_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.42 * S, 0.92 * S, 0.05 * S, 2, 2.5)),
        matTrimDark
    );
    roofHatch.position.set(topPodX + topPodW * 0.22, roofSurfaceY + 0.20 * S, baseZCenter - topPodD * 0.16);
    upperGroup.add(roofHatch);

    const riserX = -(L.baseW * 0.44);
    const riserZ = baseBackZ - 0.14 * S;
    makeStrutBetween(
        'rear_main_riser_pipe',
        [riserX, floor0Y + 0.10 * S, riserZ],
        [riserX, roofSurfaceY + 0.18 * S, riserZ],
        0.075 * S,
        matMetal,
        { parent: upperGroup, embed: 0.03 * S }
    );
    for (let bi = 0; bi < L.floors; bi++) {
        const by = floor0Y + 1.2 * S + bi * (L.podH + L.slabH * 0.6);
        if (by < roofSurfaceY) {
            makeStrutBetween(
                `rear_riser_clamp_${bi + 1}`,
                [riserX, by, riserZ],
                [riserX, by, baseBackZ + 0.08 * S],
                0.032 * S,
                matTrimDark,
                { parent: upperGroup, embed: 0.02 * S }
            );
        }
    }

    let roofBeaconY = roofSurfaceY + 1.92 * S;

    if (hasSkySignAndVents) {
        const bladeX = L.baseW * 0.5 + 0.48 * S;
        const bladeH = Math.min(4.6 * S, (roofDeckY - floor0Y) * 0.72);
        const bladeCenterY = floor0Y + L.baseH + bladeH * 0.38;
        const bladeZ = baseFrontZ - 0.18 * S;

        const bladeSign = markNamedPart(makeMesh(
            'cyber_vertical_blade_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, bladeH, 0.20 * S, 0.04 * S, 2, 2.5)),
            matTrimDark
        ));
        bladeSign.position.set(bladeX, bladeCenterY, bladeZ);
        upperGroup.add(bladeSign);

        for (const frac of [-0.36, 0, 0.36]) {
            const sy = bladeCenterY + frac * bladeH;
            makeStrutBetween(
                `blade_sign_truss_${frac === 0 ? 'c' : (frac > 0 ? 't' : 'b')}`,
                [L.baseW * 0.42, sy, bladeZ],
                [bladeX - 0.30 * S, sy, bladeZ],
                0.040 * S,
                matMetal,
                { parent: upperGroup, embed: 0.04 * S }
            );
        }

        const matBladeDecal = makeCanvasDecal('mat_mb_vertical_blade', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.neonSub;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = mainNeonHex;
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            const letters = ['R', 'A', 'M', 'E', 'N'];
            for (let li = 0; li < letters.length; li++) {
                ctx2d.fillText(letters[li], w * 0.5, h * (0.16 + li * 0.17), w * 0.78);
            }
        }, {
            width: 192, height: 512, roughness: 0.20, metalness: 0.12,
            dayEmissive: mainNeonHex, dayEmissiveIntensity: 0.42,
            nightEmissive: mainNeonHex, nightEmissiveIntensity: 1.60,
            nightUseAccent: true
        });
        mountSurfaceDecal('blade_sign_front_graphic', bladeSign, matBladeDecal, [0.64 * S, bladeH - 0.18 * S], {
            face: '+z', surfaceOffset: 0.014 * S, parent: upperGroup
        });
        mountSurfaceDecal('blade_sign_back_graphic', bladeSign, matBladeDecal, [0.64 * S, bladeH - 0.18 * S], {
            face: '-z', surfaceOffset: 0.014 * S, parent: upperGroup
        });

        const signDeckX = topPodX + 0.10 * S;
        const signDeckZ = baseZCenter + topPodD * 0.24;
        const rHeroBowl = 0.62 * S;
        const heroBowlGeo = makeLatheProfile([
            [0, 0],
            [rHeroBowl * 0.50, 0],
            [rHeroBowl * 0.62, 0.10 * S],
            [rHeroBowl, 0.48 * S],
            [rHeroBowl * 0.90, 0.52 * S],
            [rHeroBowl * 0.54, 0.24 * S],
            [0, 0.22 * S]
        ], 14);
        const heroBowl = markNamedPart(makeMesh('roof_neon_ramen_bowl', heroBowlGeo, matAwning));
        heroBowl.position.set(signDeckX, roofSurfaceY + 0.52 * S, signDeckZ);
        upperGroup.add(heroBowl);
        heroBowlGeo.dispose();

        const bowlRimGeo = makeTaperedTube([
            [signDeckX - rHeroBowl * 0.96, roofSurfaceY + 1.00 * S, signDeckZ],
            [signDeckX, roofSurfaceY + 1.00 * S, signDeckZ + rHeroBowl * 0.96],
            [signDeckX + rHeroBowl * 0.96, roofSurfaceY + 1.00 * S, signDeckZ],
            [signDeckX, roofSurfaceY + 1.00 * S, signDeckZ - rHeroBowl * 0.96]
        ], 0.045 * S, 16, 8, { closed: true });
        upperGroup.add(makeMesh('roof_neon_bowl_rim', bowlRimGeo, matNeonMain, false));
        bowlRimGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `roof_bowl_gantry_${sgn > 0 ? 'l' : 'r'}`,
                [signDeckX + sgn * 0.44 * S, roofSurfaceY - 0.02 * S, signDeckZ],
                [signDeckX + sgn * 0.28 * S, roofSurfaceY + 0.62 * S, signDeckZ],
                0.048 * S,
                matTrimDark,
                { parent: upperGroup, embed: 0.02 * S }
            );
        }

        makeStrutBetween(
            'roof_chopstick_1',
            [signDeckX - 0.18 * S, roofSurfaceY + 0.88 * S, signDeckZ],
            [signDeckX + 0.72 * S, roofSurfaceY + 1.62 * S, signDeckZ + 0.12 * S],
            [0.024 * S, 0.036 * S],
            matNeonSub,
            { parent: upperGroup, embed: 0.02 * S, shadow: false }
        );
        makeStrutBetween(
            'roof_chopstick_2',
            [signDeckX - 0.08 * S, roofSurfaceY + 0.84 * S, signDeckZ - 0.06 * S],
            [signDeckX + 0.84 * S, roofSurfaceY + 1.46 * S, signDeckZ + 0.04 * S],
            [0.024 * S, 0.036 * S],
            matNeonSub,
            { parent: upperGroup, embed: 0.02 * S, shadow: false }
        );

        const stackGeo = makeLatheProfile([
            [0, 0],
            [0.18 * S, 0],
            [0.18 * S, 0.96 * S],
            [0.24 * S, 1.04 * S],
            [0.14 * S, 1.12 * S],
            [0, 1.12 * S]
        ], 12);
        for (const [idx, dx] of [-0.34 * S, 0.14 * S].entries()) {
            const stack = makeMesh(`roof_exhaust_stack_${idx + 1}`, stackGeo, matMetal);
            stack.position.set(topPodX + topPodW * 0.24 + dx, roofSurfaceY - 0.02 * S, baseZCenter - topPodD * 0.34);
            upperGroup.add(stack);
        }
        stackGeo.dispose();

        const mastX = towerX;
        const mastZ = towerZ;
        makeStrutBetween(
            'roof_antenna_mast',
            [mastX, roofSurfaceY + 1.84 * S, mastZ],
            [mastX, roofSurfaceY + 2.86 * S, mastZ],
            [0.036 * S, 0.020 * S],
            matMetal,
            { parent: upperGroup, embed: 0.04 * S }
        );
        const beacon = makeMesh('roof_aviation_beacon', makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.06 * S, 1, 2.5), matNeonMain, false);
        beacon.position.set(mastX, roofSurfaceY + 2.90 * S, mastZ);
        upperGroup.add(beacon);
        roofBeaconY = roofSurfaceY + 2.98 * S;
    }

    addSocket('front_entry', animGroup, [-0.22 * S, floor0Y, baseFrontZ + 1.05 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [topPodX, roofSurfaceY + 0.05 * S, baseZCenter], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [-(L.baseW * 0.5) - 0.16 * S, floor0Y + 1.85 * S, baseZCenter - 0.35 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_exhaust', animGroup, [topPodX + topPodW * 0.24, hasSkySignAndVents ? roofSurfaceY + 1.12 * S : roofBeaconY, baseZCenter - topPodD * 0.34], [0, 0, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });

    addAutoCollider(baseGroup, { name: 'col_megablock_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(upperGroup, { name: 'col_megablock_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}