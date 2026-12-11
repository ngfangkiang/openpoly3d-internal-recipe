// Asset: effigy_hero_statue | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Monumental Hero Statue
// Features: Stepped Civic Plinth, Armored Effigy, Raised Torch-Blade, Heater Shield, Cape & Optional Halo/Braziers

export const meta = {
    id: 'effigy_hero_statue',
    name: 'Effigy Hero Statue',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'statue', 'effigy', 'hero', 'plaza', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'verdigris_bronze', options: ['verdigris_bronze', 'marble_gold', 'basalt_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        statueRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        hasHaloCrest: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Verdigris Hero Effigy', values: { colorway: 'verdigris_bronze', accentColor: '', statueRatio: 1.0, hasHaloCrest: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Civic Marble Memorial', values: { colorway: 'marble_gold', accentColor: '', statueRatio: 0.9, hasHaloCrest: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Gilded Colossus', values: { colorway: 'marble_gold', accentColor: '#FFBE42', statueRatio: 1.12, hasHaloCrest: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Obsidian Vigil Night', values: { colorway: 'basalt_obsidian', accentColor: '#00E5FF', statueRatio: 1.04, hasHaloCrest: true, hasFloodlights: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Vanguard Bronze Spire', values: { colorway: 'verdigris_bronze', accentColor: '#FF9E2C', statueRatio: 1.06, hasHaloCrest: false, hasFloodlights: true, nightMode: false, scale: 0.98 } }
    },
    relatedAssets: ['civic_plaza_fountain', 'memorial_archway_gate', 'heroic_lantern_bollard', 'city_marble_colonnade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeVinylHead, makeHelmetShell,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['verdigris_bronze', 'marble_gold', 'basalt_obsidian'], 'verdigris_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const statueRatio = clamp(options.statueRatio, 0.9, 1.12, 1.0);
    const hasHaloCrest = options.hasHaloCrest !== undefined ? Boolean(options.hasHaloCrest) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, statueRatio, hasHaloCrest, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        verdigris_bronze: {
            statue: '#4C7A72',
            cape: '#355752',
            stone: '#CFC7B8',
            darkStone: '#4B525D',
            trim: '#D4A24C',
            glow: '#FF9E2C'
        },
        marble_gold: {
            statue: '#EAE4D8',
            cape: '#C93B4B',
            stone: '#DDD5C7',
            darkStone: '#525964',
            trim: '#D9A74A',
            glow: '#FFBE42'
        },
        basalt_obsidian: {
            statue: '#3B4352',
            cape: '#252B36',
            stone: '#525A68',
            darkStone: '#232832',
            trim: '#B8C4D0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.verdigris_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * statueRatio;
    const L = strictLayout({
        S,
        H,
        stepApronW: 11.4 * S,
        stepApronH: 0.62 * S,
        plinthW: 9.8 * S,
        plinthH: 1.80 * S,
        pedestalW: 6.8 * S,
        pedestalH: 4.40 * S,
        daisW: 5.2 * S,
        daisH: 1.10 * S,
        figBaseY: (0.62 + 1.80 + 4.40 + 1.10 - 0.16) * S,
        legH: 5.25 * H,
        pelvisH: 1.25 * H,
        torsoH: 3.85 * H,
        torsoW: 3.55 * H,
        torsoD: 2.25 * H,
        headH: 2.95 * H,
        rLeg: 0.68 * H,
        rArm: 0.54 * H,
        rSword: 0.22 * H,
        rHalo: 3.15 * H,
        hasHaloCrest: hasHaloCrest ? 1 : 0,
        hasFloodlights: hasFloodlights ? 1 : 0
    });

    const isMarble = colorway === 'marble_gold';
    const matStatue = makeMat('mat_effigy_body', 'primary_surface', {
        color: pal.statue,
        roughness: isMarble ? 0.52 : 0.42,
        metalness: isMarble ? 0.06 : 0.46,
        hdrMetalness: isMarble ? 0.12 : 0.78,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matCape = makeMat('mat_effigy_cape', 'cloth_accent', {
        color: pal.cape,
        roughness: 0.66,
        metalness: isMarble ? 0.04 : 0.28,
        hdrMetalness: isMarble ? 0.08 : 0.52,
        microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.87,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_plinth_dark', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matTrim = makeMat('mat_effigy_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matGlow = makeMat('mat_effigy_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.verdigris_bronze;
        const g = rHex(applied.accentColor, p.glow);
        const marbleMode = applied.colorway === 'marble_gold';
        if (matByName.mat_effigy_body) {
            matByName.mat_effigy_body.color.set(p.statue);
            setBasePbr(matByName.mat_effigy_body, {
                roughness: marbleMode ? 0.52 : 0.42,
                metalness: marbleMode ? 0.06 : 0.46,
                hdrMetalness: marbleMode ? 0.12 : 0.78
            });
        }
        if (matByName.mat_effigy_cape) matByName.mat_effigy_cape.color.set(p.cape);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_dark) matByName.mat_plinth_dark.color.set(p.darkStone);
        if (matByName.mat_effigy_trim) matByName.mat_effigy_trim.color.set(p.trim);
        if (matByName.mat_effigy_glow) {
            matByName.mat_effigy_glow.color.set(g);
            setDayEmissive(matByName.mat_effigy_glow, g, 0.38);
            setNightEmissive(matByName.mat_effigy_glow, g, 1.75);
        }
    });

    // ---- 1. Stepped Civic Plinth & Monumental Pedestal ----
    const plinthGroup = makeGroup('monument_plinth_group');
    animGroup.add(plinthGroup);

    const stepApron = markNamedPart(makeMesh(
        'plinth_step_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepApronW, L.stepApronH, L.stepApronW, 0.12 * S, 2, 2.5)),
        matDarkStone
    ));
    stepApron.position.set(0, L.stepApronH * 0.5, 0);
    plinthGroup.add(stepApron);

    const plinthBaseY = L.stepApronH - 0.04 * S;
    const plinthBase = markNamedPart(makeMesh(
        'plinth_base_tier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5, 0.96)),
        matStone
    ));
    plinthBase.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    plinthGroup.add(plinthBase);

    const plinthCap = makeMesh(
        'plinth_base_cornice',
        makeRoundedBox(L.plinthW - 0.18 * S, 0.28 * S, L.plinthW - 0.18 * S, 0.07 * S, 1, 2.5),
        matTrim
    );
    plinthCap.position.set(0, plinthBaseY + L.plinthH - 0.06 * S, 0);
    plinthGroup.add(plinthCap);

    // Front grand ceremonial stair flights (non-overlapping stepped slabs, >= 0.25m depth steps)
    for (let si = 0; si < 3; si++) {
        const sw = (4.4 - si * 0.45) * S;
        const sh = 0.34 * S;
        const sd = (1.65 - si * 0.42) * S;
        const stair = makeMesh(`plinth_front_stair_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.06 * S, 1, 2.5), matStone);
        stair.position.set(0, L.stepApronH + si * 0.32 * S + sh * 0.5 - 0.05 * S, L.plinthW * 0.5 + sd * 0.42 - 0.18 * S);
        plinthGroup.add(stair);
    }

    const pedBaseY = plinthBaseY + L.plinthH - 0.04 * S;
    const pedestal = markNamedPart(makeMesh(
        'monument_pedestal_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.18 * S, 2, 2.5, 0.88)),
        matStone
    ));
    pedestal.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    plinthGroup.add(pedestal);

    // Recessed front memorial alcove + rear architectural relief niche
    const frontAlcove = markNamedPart(makeMesh(
        'pedestal_front_alcove',
        makeRecessedPanel(2.55 * S, 2.05 * S, 0.68 * S, 0.28 * S, 0.46 * S, 0.06 * S),
        matDarkStone
    ));
    frontAlcove.position.set(0, pedBaseY + 1.12 * S, L.pedestalW * 0.48 + 0.08 * S);
    plinthGroup.add(frontAlcove);

    const alcoveEmblem = makeMesh(
        'pedestal_alcove_beacon',
        makeRoundedBox(1.15 * S, 0.32 * S, 0.16 * S, 0.05 * S, 1, 2.5),
        matGlow,
        false
    );
    alcoveEmblem.position.set(0, pedBaseY + 1.12 * S, L.pedestalW * 0.48 - 0.04 * S);
    plinthGroup.add(alcoveEmblem);

    const rearNiche = makeMesh(
        'pedestal_rear_niche',
        makeRecessedPanel(2.30 * S, 2.40 * S, 0.58 * S, 0.26 * S, 0.36 * S, 0.05 * S, { upAxis: '-z' }),
        matDarkStone
    );
    rearNiche.position.set(0, pedBaseY + 1.85 * S, -(L.pedestalW * 0.48 + 0.06 * S));
    plinthGroup.add(rearNiche);

    // 512px Bronze Commemorative Plaque on front pedestal face above alcove
    const matPlaque = makeCanvasDecal('mat_effigy_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GUARDIAN EFFIGY', w * 0.5, h * 0.40, w - 110);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CIVIC MONUMENT · MMXXVI', w * 0.5, h * 0.70, w - 120);
    }, {
        width: 512,
        height: 192,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('pedestal_hero_plaque', pedestal, matPlaque, [3.25 * S, 0.95 * S], {
        face: '+z',
        offsetUV: [0, 1.32 * S],
        surfaceOffset: 0.028 * S,
        parent: plinthGroup
    });

    // Helical bronze laurel ribbon hugging pedestal shaft
    const pedRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.pedestalW * 0.55) * (1 - 0.12 * t) + 0.09 * S,
        pedBaseY + 0.55 * S,
        pedBaseY + L.pedestalH - 0.55 * S,
        { turns: 1.0, samples: 26, thickness: 0.12 * S, width: 0.28 * S, embed: 0.025 * S, startDeg: 45 }
    );
    plinthGroup.add(markNamedPart(makeMesh('pedestal_laurel_ribbon', pedRibbonGeo, matTrim)));
    pedRibbonGeo.dispose();

    // 4 Corner Pedestal Pilasters + Plinth Bollards
    const pilGeo = makeRoundedBox(0.72 * S, L.pedestalH - 0.22 * S, 0.72 * S, 0.10 * S, 1, 2.5, 0.90);
    const bolGeo = makeRoundedBox(0.48 * S, 1.05 * S, 0.48 * S, 0.07 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`pedestal_pilaster_${tag}`, pilGeo, matDarkStone);
            pil.position.set(sx * (L.pedestalW * 0.45), pedBaseY + L.pedestalH * 0.5 - 0.06 * S, sz * (L.pedestalW * 0.45));
            plinthGroup.add(pil);

            const bol = makeMesh(`plinth_bollard_${tag}`, bolGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.44), plinthBaseY + L.plinthH + 0.45 * S, sz * (L.plinthW * 0.44));
            plinthGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    // Pedestal Crown Cornice & Sculpted Statue Dais
    const pedCornice = makeMesh(
        'pedestal_upper_cornice',
        makeRoundedBox(L.pedestalW + 0.42 * S, 0.44 * S, L.pedestalW + 0.42 * S, 0.10 * S, 1, 2.5),
        matTrim
    );
    pedCornice.position.set(0, pedBaseY + L.pedestalH - 0.10 * S, 0);
    plinthGroup.add(pedCornice);

    const daisBaseY = pedBaseY + L.pedestalH - 0.04 * S;
    const daisGeo = makeLatheProfile([
        [0, 0],
        [L.daisW * 0.56, 0],
        [L.daisW * 0.54, L.daisH * 0.35],
        [L.daisW * 0.48, L.daisH * 0.85],
        [L.daisW * 0.46, L.daisH],
        [0, L.daisH]
    ], 16);
    const dais = markNamedPart(makeMesh('statue_hero_dais', daisGeo, matDarkStone));
    dais.position.set(0, daisBaseY, 0);
    plinthGroup.add(dais);
    daisGeo.dispose();

    const daisRim = makeMesh(
        'statue_dais_rim',
        makeLatheProfile([
            [L.daisW * 0.46, 0],
            [L.daisW * 0.51, 0.06 * S],
            [L.daisW * 0.51, 0.24 * S],
            [L.daisW * 0.45, 0.28 * S]
        ], 16),
        matTrim
    );
    daisRim.position.set(0, daisBaseY + L.daisH - 0.24 * S, 0);
    plinthGroup.add(daisRim);

    // ---- 2. Monumental Heroic Effigy Figure ----
    const effigyGroup = makeGroup('effigy_figure_group');
    effigyGroup.position.set(0, L.figBaseY, 0);
    animGroup.add(effigyGroup);

    // Armored Boots, Greaves & Thighs (heroic wide planted stance)
    const stanceX = 1.08 * H;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const zStance = sx > 0 ? 0.28 * H : -0.18 * H;

        const bootSole = makeMesh(
            `effigy_boot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(1.38 * H, 1.05 * H, 2.05 * H, 0.24 * H, 2, 2.4)),
            matDarkStone
        );
        bootSole.position.set(sx * stanceX, 0.52 * H, zStance + 0.22 * H);
        bootSole.rotation.y = sx * 0.14;
        effigyGroup.add(bootSole);

        const toeCap = makeMesh(
            `effigy_boot_toecap_${tag}`,
            makeRoundedBox(1.22 * H, 0.62 * H, 0.85 * H, 0.20 * H, 1, 2.4),
            matTrim
        );
        toeCap.position.set(sx * stanceX, 0.44 * H, zStance + 0.96 * H);
        toeCap.rotation.y = sx * 0.14;
        effigyGroup.add(toeCap);

        const legGeo = makeTaperedTube(
            [
                [sx * stanceX, 0.82 * H, zStance],
                [sx * (stanceX * 0.92), 2.85 * H, zStance * 0.55 + 0.12 * H],
                [sx * (stanceX * 0.82), L.legH + 0.25 * H, 0]
            ],
            [L.rLeg * 0.96, L.rLeg * 1.05, L.rLeg * 1.18],
            12,
            12
        );
        effigyGroup.add(markNamedPart(makeMesh(`effigy_leg_${tag}`, legGeo, matStatue)));
        legGeo.dispose();

        const kneeGuard = makeMesh(
            `effigy_knee_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(1.18 * H, 1.08 * H, 0.68 * H, 0.22 * H, 2, 2.4)),
            matTrim
        );
        kneeGuard.position.set(sx * (stanceX * 0.93), 2.88 * H, zStance * 0.55 + L.rLeg * 0.88);
        effigyGroup.add(kneeGuard);
    }

    // Armored Pelvis, Tassets & Waist Belt
    const pelvisY = L.legH + L.pelvisH * 0.42;
    const pelvis = markNamedPart(makeMesh(
        'effigy_pelvis_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.86, L.pelvisH, L.torsoD * 0.88, 0.28 * H, 2, 2.45)),
        matStatue
    ));
    pelvis.position.set(0, pelvisY, 0);
    effigyGroup.add(pelvis);

    const belt = makeMesh(
        'effigy_waist_belt',
        makeRoundedBox(L.torsoW * 0.92, 0.62 * H, L.torsoD * 0.95, 0.14 * H, 2, 2.45),
        matTrim
    );
    belt.position.set(0, pelvisY + L.pelvisH * 0.42, 0);
    effigyGroup.add(belt);

    const buckle = makeMesh(
        'effigy_belt_buckle',
        makeRoundedBox(0.88 * H, 0.78 * H, 0.34 * H, 0.10 * H, 1, 2.4),
        matGlow,
        false
    );
    buckle.position.set(0, pelvisY + L.pelvisH * 0.42, L.torsoD * 0.48 + 0.08 * H);
    effigyGroup.add(buckle);

    // Front & side armored tasset plates
    const frontTabard = makeMesh(
        'effigy_front_tabard',
        makeRoundedBox(1.25 * H, 2.35 * H, 0.26 * H, 0.08 * H, 1, 2.4, 0.82),
        matCape
    );
    frontTabard.position.set(0, pelvisY - 1.05 * H, L.torsoD * 0.46 + 0.06 * H);
    frontTabard.rotation.x = -0.06;
    effigyGroup.add(frontTabard);

    for (const sx of [-1, 1]) {
        const tasset = makeMesh(
            `effigy_hip_tasset_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.42 * H, 1.55 * H, 1.45 * H, 0.10 * H, 1, 2.4),
            matStatue
        );
        tasset.position.set(sx * (L.torsoW * 0.48), pelvisY - 0.45 * H, 0.04 * H);
        tasset.rotation.z = sx * 0.16;
        effigyGroup.add(tasset);
    }

    // Heroic V-Tapered Armored Cuirass & Collar Gorget
    const torsoBaseY = pelvisY + L.pelvisH * 0.45;
    const cuirass = markNamedPart(makeMesh(
        'effigy_chest_cuirass',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.38 * H, 2, 2.45, 1.18)),
        matStatue
    ));
    cuirass.position.set(0, torsoBaseY + L.torsoH * 0.5, 0);
    effigyGroup.add(cuirass);

    const chestPlate = makeMesh(
        'effigy_chest_crest_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, L.torsoH * 0.48, 0.48 * H, 0.14 * H, 2, 2.4, 1.12)),
        matTrim
    );
    chestPlate.position.set(0, torsoBaseY + L.torsoH * 0.64, L.torsoD * 0.48 + 0.06 * H);
    effigyGroup.add(chestPlate);

    const chestCore = makeMesh(
        'effigy_chest_emblem_core',
        makeFaceted(new THREE.OctahedronGeometry(0.44 * H, 0)),
        matGlow,
        false
    );
    chestCore.position.set(0, torsoBaseY + L.torsoH * 0.66, L.torsoD * 0.52 + 0.24 * H);
    chestCore.scale.set(0.85, 1.25, 0.45);
    effigyGroup.add(chestCore);

    // Cross-chest heroic baldric sash (asymmetric focal accent)
    const baldricGeo = makeTaperedTube(
        [
            [L.torsoW * 0.42, torsoBaseY + L.torsoH * 0.92, L.torsoD * 0.44],
            [0.10 * H, torsoBaseY + L.torsoH * 0.52, L.torsoD * 0.56],
            [-L.torsoW * 0.44, torsoBaseY + 0.22 * H, L.torsoD * 0.42]
        ],
        [0.24 * H, 0.26 * H, 0.24 * H],
        10,
        8,
        { profile: 'strap', aspect: 0.42 }
    );
    effigyGroup.add(makeMesh('effigy_chest_baldric', baldricGeo, matTrim));
    baldricGeo.dispose();

    const shoulderY = torsoBaseY + L.torsoH - 0.25 * H;
    const gorgetGeo = makeLatheProfile([
        [0, 0],
        [1.35 * H, 0],
        [1.48 * H, 0.48 * H],
        [1.15 * H, 0.78 * H],
        [0, 0.78 * H]
    ], 14);
    const gorget = makeMesh('effigy_neck_gorget', gorgetGeo, matTrim);
    gorget.position.set(0, torsoBaseY + L.torsoH - 0.12 * H, 0);
    effigyGroup.add(gorget);
    gorgetGeo.dispose();

    // Sculpted Armored Pauldrons (left heavier/shield-bearing, right raised for sword swing)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pauldron = markNamedPart(makeMesh(
            `effigy_pauldron_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(1.65 * H, 1.48 * H, 1.88 * H, 0.36 * H, 2, 2.45)),
            matStatue
        ));
        pauldron.position.set(sx * (L.torsoW * 0.60), shoulderY + (sx < 0 ? 0.32 * H : 0.05 * H), 0);
        pauldron.rotation.z = sx * (sx < 0 ? -0.35 : 0.24);
        effigyGroup.add(pauldron);

        const pRim = makeMesh(
            `effigy_pauldron_rim_${tag}`,
            makeRoundedBox(1.76 * H, 0.30 * H, 1.98 * H, 0.08 * H, 1, 2.4),
            matTrim
        );
        pRim.position.set(pauldron.position.x, pauldron.position.y - 0.32 * H, 0);
        pRim.rotation.z = pauldron.rotation.z;
        effigyGroup.add(pRim);
    }

    // ---- 3. Monumental Head, Crested Helmet & Optional Sun-Halo ----
    const headBaseY = torsoBaseY + L.torsoH + 0.42 * H;
    const headCenterY = headBaseY + L.headH * 0.46;

    const neck = makeMesh(
        'effigy_neck_column',
        makeLatheProfile([
            [0, 0],
            [0.82 * H, 0],
            [0.72 * H, 0.78 * H],
            [0, 0.78 * H]
        ], 12),
        matStatue
    );
    neck.position.set(0, torsoBaseY + L.torsoH - 0.05 * H, 0);
    effigyGroup.add(neck);

    const headMesh = markNamedPart(makeMesh('effigy_sculpted_head', makeVinylHead(L.headH, 16), matStatue));
    headMesh.position.set(0, headCenterY, 0);
    effigyGroup.add(headMesh);

    const helmGeo = makeHelmetShell(L.headH, {
        style: 'combat_helm',
        expand: 0.085,
        wallThick: 0.055,
        faceOpenHalfWDeg: 48,
        faceTopElevDeg: 28,
        faceBotElevDeg: -34,
        browPeak: 0.07,
        crownRidge: 0.06
    });
    const helmMesh = markNamedPart(makeMesh('effigy_hero_helmet', helmGeo, matTrim));
    helmMesh.position.set(0, headCenterY, 0);
    effigyGroup.add(helmMesh);
    helmGeo.dispose();

    // Sculpted Visor Brow & Glowing Eyes Slit
    const visorBar = makeMesh(
        'effigy_helm_visor_slit',
        makeRoundedBox(L.headH * 0.58, L.headH * 0.14, L.headH * 0.24, 0.06 * H, 1, 2.4),
        matGlow,
        false
    );
    visorBar.position.set(0, headCenterY + L.headH * 0.03, L.headH * 0.44);
    effigyGroup.add(visorBar);

    // Helmet Crest Plume (Sweeping Sagittal Fin)
    const crestPts = [
        [0, 0.15 * H],
        [0.45 * H, 1.35 * H],
        [-0.35 * H, 1.62 * H],
        [-1.35 * H, 1.25 * H],
        [-1.85 * H, 0.25 * H],
        [-1.15 * H, -0.35 * H],
        [-0.25 * H, 0.05 * H]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.34 * H, 0.06 * H, { axis: 'x', bevelSegments: 2 });
    const crestMesh = markNamedPart(makeMesh('effigy_helmet_crest', crestGeo, matCape));
    crestMesh.position.set(0, headCenterY + L.headH * 0.46, 0.15 * H);
    effigyGroup.add(crestMesh);
    crestGeo.dispose();

    // Optional Monumental Radiant Sun-Halo behind the Hero's Head (`hasHaloCrest` structure knob)
    if (hasHaloCrest) {
        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.22 * H, 10, 28);
        const haloRing = markNamedPart(makeMesh('effigy_radiant_halo', haloRingGeo, matTrim));
        haloRing.position.set(0, headCenterY + 0.35 * H, -1.05 * H);
        effigyGroup.add(haloRing);
        haloRingGeo.dispose();

        // Bridge halo cleanly into upper back armor
        makeStrutBetween(
            'effigy_halo_mount_strut',
            [0, shoulderY - 0.10 * H, -L.torsoD * 0.44],
            [0, headCenterY + 0.35 * H - L.rHalo * 0.72, -1.05 * H],
            [0.24 * H, 0.18 * H],
            matDarkStone,
            { embed: 0.18 * H, radialSeg: 8, parent: effigyGroup }
        );

        const rayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.24 * H, 1.35 * H, 4)));
        for (let ri = 0; ri < 7; ri++) {
            const ang = (-0.65 + (ri / 6) * 1.30) * Math.PI * 0.5;
            const rx = Math.sin(ang) * (L.rHalo + 0.58 * H);
            const ry = Math.cos(ang) * (L.rHalo + 0.58 * H);
            const ray = makeMesh(`effigy_halo_ray_${ri + 1}`, rayGeo, ri % 2 === 0 ? matTrim : matGlow, ri % 2 === 0);
            ray.position.set(rx, headCenterY + 0.35 * H + ry, -1.05 * H);
            ray.rotation.z = -ang;
            effigyGroup.add(ray);
        }
        rayGeo.dispose();
    }

    // ---- 4. Raised Right Arm + Monumental Skyward Hero Torch-Blade ----
    const rShoulderPos = [-L.torsoW * 0.58, shoulderY + 0.15 * H, 0.05 * H];
    const rElbowPos = [-L.torsoW * 0.88, shoulderY + 1.85 * H, 0.45 * H];
    const rHandPos = [-L.torsoW * 0.72, shoulderY + 3.65 * H, 0.62 * H];

    const rArmGeo = makeTaperedTube(
        [rShoulderPos, rElbowPos, rHandPos],
        [L.rArm * 1.08, L.rArm * 0.96, L.rArm * 0.84],
        12,
        10
    );
    effigyGroup.add(markNamedPart(makeMesh('effigy_right_arm', rArmGeo, matStatue)));
    rArmGeo.dispose();

    const rGauntlet = makeMesh(
        'effigy_right_gauntlet',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * H, 1.25 * H, 1.18 * H, 0.24 * H, 2, 2.4)),
        matTrim
    );
    rGauntlet.position.set(rHandPos[0], rHandPos[1], rHandPos[2]);
    effigyGroup.add(rGauntlet);

    // Monumental Heroic Greatsword raised vertically skyward from right gauntlet
    const swordGroup = makeGroup('effigy_hero_sword');
    swordGroup.position.set(rHandPos[0], rHandPos[1], rHandPos[2]);
    swordGroup.rotation.set(0.06, 0, -0.06);
    effigyGroup.add(swordGroup);

    const gripGeo = makeLatheProfile([
        [0, -1.25 * H],
        [L.rSword * 1.35, -1.15 * H],
        [L.rSword * 0.92, -0.82 * H],
        [L.rSword * 0.95, 0.92 * H],
        [0, 0.92 * H]
    ], 12);
    swordGroup.add(makeMesh('sword_pommel_grip', gripGeo, matDarkStone));
    gripGeo.dispose();

    const guard = markNamedPart(makeMesh(
        'sword_crossguard',
        bakeConvexEdgeHighlight(makeRoundedBox(2.45 * H, 0.56 * H, 0.78 * H, 0.14 * H, 2, 2.4)),
        matTrim
    ));
    guard.position.set(0, 1.05 * H, 0);
    swordGroup.add(guard);

    const bladePts = [
        [-0.58 * H, 0],
        [0.58 * H, 0],
        [0.44 * H, 5.45 * H],
        [0, 6.85 * H],
        [-0.44 * H, 5.45 * H]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.28 * H, 0.08 * H, { axis: 'z', bevelSegments: 2 });
    const bladeMesh = markNamedPart(makeMesh('sword_monumental_blade', bladeGeo, matStatue));
    bladeMesh.position.set(0, 1.22 * H, 0);
    swordGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bladeCore = makeMesh(
        'sword_radiant_fuller',
        makeRoundedBox(0.24 * H, 4.85 * H, 0.36 * H, 0.06 * H, 1, 2.4, 0.65),
        matGlow,
        false
    );
    bladeCore.position.set(0, 3.85 * H, 0);
    swordGroup.add(bladeCore);

    // ---- 5. Left Arm + Grand Embossed Heater Shield ----
    const lShoulderPos = [L.torsoW * 0.58, shoulderY - 0.05 * H, 0.05 * H];
    const lElbowPos = [L.torsoW * 0.84, shoulderY - 1.75 * H, 0.25 * H];
    const lHandPos = [L.torsoW * 0.76, shoulderY - 2.95 * H, 1.08 * H];

    const lArmGeo = makeTaperedTube(
        [lShoulderPos, lElbowPos, lHandPos],
        [L.rArm * 1.08, L.rArm * 0.96, L.rArm * 0.84],
        12,
        10
    );
    effigyGroup.add(markNamedPart(makeMesh('effigy_left_arm', lArmGeo, matStatue)));
    lArmGeo.dispose();

    const lGauntlet = makeMesh(
        'effigy_left_gauntlet',
        bakeConvexEdgeHighlight(makeRoundedBox(1.15 * H, 1.15 * H, 1.15 * H, 0.22 * H, 2, 2.4)),
        matTrim
    );
    lGauntlet.position.set(lHandPos[0], lHandPos[1], lHandPos[2]);
    effigyGroup.add(lGauntlet);

    const shieldGroup = makeGroup('effigy_hero_shield');
    shieldGroup.position.set(lHandPos[0] + 0.18 * H, lHandPos[1] - 0.25 * H, lHandPos[2] + 0.55 * H);
    shieldGroup.rotation.set(-0.08, 0.42, 0.04);
    effigyGroup.add(shieldGroup);

    const shieldPts = [
        [-1.35 * H, 1.65 * H],
        [1.35 * H, 1.65 * H],
        [1.22 * H, -0.35 * H],
        [0, -1.95 * H],
        [-1.22 * H, -0.35 * H]
    ];
    const shieldBodyGeo = makeBeveledExtrude(shieldPts, 0.36 * H, 0.10 * H, { axis: 'z', bevelSegments: 2 });
    const shieldBody = markNamedPart(makeMesh('shield_heater_body', shieldBodyGeo, matStatue));
    shieldGroup.add(shieldBody);
    shieldBodyGeo.dispose();

    const shieldRimGeo = makeBeveledExtrude(
        shieldPts.map(([px, py]) => [px * 1.07, py * 1.06]),
        0.24 * H,
        0.08 * H,
        { axis: 'z', bevelSegments: 2 }
    );
    const shieldRim = makeMesh('shield_trim_rim', shieldRimGeo, matTrim);
    shieldRim.position.set(0, 0, -0.09 * H);
    shieldGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const matShieldCrest = makeCanvasDecal('mat_effigy_shield_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cape;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.62, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.38, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('shield_crest_emblem', shieldBody, matShieldCrest, [1.52 * H, 1.52 * H], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, 0.20 * H],
        surfaceOffset: 0.032 * H,
        parent: shieldGroup
    });

    // ---- 6. Sweeping Sculpted Hero Cape (Back-3/4 Focal Polish) ----
    const capeGeo = makeSubdividedSheet(L.torsoW * 1.18, shoulderY - 0.55 * H, 0.32 * H, {
        segX: 8,
        segY: 10,
        topWidthRatio: 0.72,
        bottomWidthRatio: 1.24,
        curveZ: -1.15 * H,
        slopeZ: -0.95 * H,
        wrapCurvX: 0.18,
        pleatAmp: 0.22 * H,
        pleatCount: 3,
        centered: false
    });
    const capeMesh = markNamedPart(makeMesh('effigy_sculpted_cape', capeGeo, matCape));
    capeMesh.position.set(0.18 * H, shoulderY + 0.12 * H, -L.torsoD * 0.44);
    effigyGroup.add(capeMesh);
    capeGeo.dispose();

    // Cape shoulder clasps & structural rear stone brace anchoring cape to dais
    for (const sx of [-1, 1]) {
        const clasp = makeMesh(
            `effigy_cape_clasp_${sx > 0 ? 'l' : 'r'}`,
            new THREE.SphereGeometry(0.32 * H, 10, 8),
            matTrim
        );
        clasp.position.set(sx * (L.torsoW * 0.38), shoulderY + 0.10 * H, L.torsoD * 0.42);
        effigyGroup.add(clasp);
    }

    makeStrutBetween(
        'effigy_cape_dais_brace',
        [0.18 * H, 1.25 * H, -L.torsoD * 0.44 - 1.45 * H],
        [0, 0.15 * H, -L.daisW * 0.34],
        [0.36 * H, 0.44 * H],
        matDarkStone,
        { embed: 0.22 * H, radialSeg: 8, parent: effigyGroup }
    );

    // ---- 7. Optional Flanking Eternal Braziers / Uplights (`hasFloodlights` structure knob) ----
    if (hasFloodlights) {
        const brazierBaseGeo = makeLatheProfile([
            [0, 0],
            [0.64 * S, 0],
            [0.48 * S, 0.42 * S],
            [0.36 * S, 0.95 * S],
            [0.72 * S, 1.28 * S],
            [0.68 * S, 1.42 * S],
            [0, 1.32 * S]
        ], 12);
        const flameGeo = makeFaceted(new THREE.ConeGeometry(0.42 * S, 1.05 * S, 6));
        for (const [fx, fz] of [[-0.80, 0.80], [0.80, 0.80], [-0.80, -0.80], [0.80, -0.80]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const brazier = makeMesh(`plinth_brazier_${tag}`, brazierBaseGeo, matDarkStone);
            placeOnPlinth(brazier, plinthBase, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.06 * S });
            plinthGroup.add(brazier);

            const flame = makeMesh(`plinth_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(brazier.position.x, brazier.position.y + 1.65 * S, brazier.position.z);
            plinthGroup.add(flame);
        }
        brazierBaseGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    const topPeakY = L.figBaseY + rHandPos[1] + 8.15 * H;
    addSocket('front_entry', animGroup, [0, L.stepApronH, L.plinthW * 0.5 + 1.55 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [rHandPos[0], topPeakY + 0.35 * S, rHandPos[2]], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(plinthBase, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pedestal, { name: 'col_pedestal_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(effigyGroup, { name: 'col_effigy_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}