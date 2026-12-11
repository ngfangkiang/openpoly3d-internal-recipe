// Asset: soviet_kirov_gondola | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Armored dieselpunk airship command gondola with 3-sided glazed bridge, articulated ventral bomb bay,
// twin outrigger propeller nacelles, overhead dirigible suspension rigging, and optional aft flak turret.

export const meta = {
    id: 'soviet_kirov_gondola',
    name: 'Soviet Kirov Gondola',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_bomb_bay', 'rotating_propellers', 'aimable_turret'],
    sceneTags: ['airship', 'gondola', 'dieselpunk', 'military', 'soviet', 'bomber', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_crimson', options: ['soviet_crimson', 'arctic_fleet', 'iron_curtain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasDorsalTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Fleet Hero', values: { colorway: 'soviet_crimson', accentColor: '', hullLength: 5.6, hasDorsalTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Scout Pod', values: { colorway: 'arctic_fleet', accentColor: '', hullLength: 4.8, hasDorsalTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Bomber Open', values: { colorway: 'soviet_crimson', accentColor: '', hullLength: 6.4, hasDorsalTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Raid Curtain', values: { colorway: 'iron_curtain', accentColor: '#FF9E2C', hullLength: 5.2, hasDorsalTurret: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Cargo Open', values: { colorway: 'arctic_fleet', accentColor: '#00E5FF', hullLength: 6.0, hasDorsalTurret: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['soviet_airship_mooring_mast', 'soviet_heavy_aerial_bomb', 'soviet_airship_commander', 'soviet_flak_gun_emplacement'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildElevatedTurret,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_crimson', 'arctic_fleet', 'iron_curtain'], 'soviet_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.4, 5.6);
    const hasDorsalTurret = options.hasDorsalTurret !== undefined ? Boolean(options.hasDorsalTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasDorsalTurret, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        soviet_crimson: { hull: '#4A534C', armor: '#B82E38', iron: '#323840', brass: '#D4A24C', leather: '#5E3824', glow: '#FF9E2C', star: '#D62828' },
        arctic_fleet: { hull: '#C6D1DA', armor: '#2E435A', iron: '#37414C', brass: '#D8AC54', leather: '#4B3A2E', glow: '#00E5FF', star: '#C93B4B' },
        iron_curtain: { hull: '#383E46', armor: '#8F262E', iron: '#232830', brass: '#C48F45', leather: '#4A2E20', glow: '#FF7B29', star: '#E03131' }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        hullW: 2.16 * S,
        halfW: 1.08 * S,
        skidH: 0.44 * S,
        keelY: 0.44 * S,
        chineY: 0.94 * S,
        deckY: 1.48 * S,
        bridgeRoofY: 2.26 * S,
        rigTopY: 2.94 * S,
        bridgeFrontZ: hullLength * 0.43 * S,
        bridgeRearZ: hullLength * 0.14 * S,
        nacelleX: 1.56 * S,
        nacelleY: 1.18 * S,
        nacelleZ: -hullLength * 0.18 * S,
        rNacelle: 0.34 * S,
        rProp: 0.64 * S,
        bayLen: hullLength * 0.32 * S,
        bayHalfW: 0.44 * S,
        bayZ: -0.18 * S,
        turretZ: -hullLength * 0.24 * S,
        rBomb: 0.20 * S,
        rHelm: 0.21 * S,
        rSearchlight: 0.16 * S,
        rRivet: 0.026 * S
    });

    const matHull = makeMat('mat_kirov_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.48, metalness: 0.26, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_kirov_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.42, metalness: 0.18, hdrClearcoat: 0.32, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_kirov_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.72, metalness: 0.24, hdrMetalness: 0.52, microKind: 'metal'
    });
    const matBrass = makeMat('mat_kirov_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_kirov_steel', 'metal_hardware', {
        color: '#9AA5B1', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_kirov_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_kirov_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_kirov_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_kirov_beacon', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const drawStar = (ctx, cx, cy, rOuter, rInner, fill, stroke) => {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? rOuter : rInner;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        if (stroke) {
            ctx.lineWidth = 6;
            ctx.strokeStyle = stroke;
            ctx.stroke();
        }
    };

    const decalFlankMat = makeCanvasDecal('decal_kirov_flank', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.armor;
        ctx.fillRect(16, h * 0.24, w - 32, h * 0.52);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, h * 0.26, w - 44, h * 0.48);
        drawStar(ctx, 110, h * 0.5, 58, 24, '#FFD166', '#8C1D24');
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('KIROV-01', 196, h * 0.51, w - 230);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.12 });

    const decalProwStarMat = makeCanvasDecal('decal_kirov_prow_star', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fillStyle = pal.armor;
        ctx.fill();
        ctx.lineWidth = 16;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();
        drawStar(ctx, w * 0.5, h * 0.5, w * 0.30, w * 0.125, '#FFD166', '#6E141B');
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

    const decalConsoleMat = makeCanvasDecal('decal_kirov_console', (ctx, w, h) => {
        ctx.fillStyle = '#1B2026';
        ctx.fillRect(0, 0, w, h);
        const dialXs = [92, 256, 420];
        for (const dx of dialXs) {
            ctx.beginPath();
            ctx.arc(dx, h * 0.48, 56, 0, Math.PI * 2);
            ctx.fillStyle = '#272E36';
            ctx.fill();
            ctx.lineWidth = 6;
            ctx.strokeStyle = pal.brass;
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(dx, h * 0.48);
            ctx.lineTo(dx + 32, h * 0.48 - 28);
            ctx.strokeStyle = '#FF5A36';
            ctx.lineWidth = 5;
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ALT 420M · PRESS OK', w * 0.5, h * 0.86, w - 40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_crimson;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kirov_hull) matByName.mat_kirov_hull.color.set(p.hull);
        if (matByName.mat_kirov_armor) matByName.mat_kirov_armor.color.set(p.armor);
        if (matByName.mat_kirov_iron) matByName.mat_kirov_iron.color.set(p.iron);
        if (matByName.mat_kirov_brass) matByName.mat_kirov_brass.color.set(p.brass);
        if (matByName.mat_kirov_leather) matByName.mat_kirov_leather.color.set(p.leather);
        if (matByName.mat_kirov_glow) {
            matByName.mat_kirov_glow.color.set(gx);
            setDayEmissive(matByName.mat_kirov_glow, gx, 0.28);
            setNightEmissive(matByName.mat_kirov_glow, gx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Trunk (`fuselage_pivot`) ----
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'airship_gondola', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // ---- 2. Primary Armored Boat-Hull Gondola (Loft + Armor Belts + Prow Ram) ----
    const hullSection = (hw, topY, chineY, botY, bhw) => [
        [0, botY],
        [bhw, botY],
        [hw, chineY],
        [hw * 0.90, topY],
        [0, topY + 0.035 * S],
        [-hw * 0.90, topY],
        [-hw, chineY],
        [-bhw, botY]
    ];
    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, 0],
        [0, 0, L.halfL * 0.72],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: hullSection(L.halfW * 0.42, L.deckY - 0.06 * S, L.chineY + 0.08 * S, L.keelY + 0.22 * S, L.halfW * 0.22) },
        { t: 0.16, profile: hullSection(L.halfW * 0.92, L.deckY, L.chineY, L.keelY + 0.04 * S, L.halfW * 0.62) },
        { t: 0.50, profile: hullSection(L.halfW, L.deckY, L.chineY, L.keelY, L.halfW * 0.68) },
        { t: 0.84, profile: hullSection(L.halfW * 0.88, L.deckY, L.chineY + 0.02 * S, L.keelY + 0.05 * S, L.halfW * 0.54) },
        { t: 1.00, profile: hullSection(L.halfW * 0.26, L.deckY - 0.04 * S, L.chineY + 0.12 * S, L.keelY + 0.24 * S, L.halfW * 0.14) }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 16, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('gondola_armored_hull', hullGeo, matHull));
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    // Crimson armored rub-rails / belt plates on port & starboard flanks
    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, L.length * 0.66, 0.024 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const belt = makeMesh(`hull_armor_belt_${tag}`, beltGeo, matArmor);
        belt.position.set(sgn * (L.halfW - 0.02 * S), L.chineY + 0.16 * S, -0.04 * S);
        fuselagePivot.add(belt);
        mountSurfaceDecal(`decal_flank_${tag}`, belt, decalFlankMat, [0.92 * S, 0.44 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0.16 * S, 0], conformToSurface: 'auto'
        });
    }
    beltGeo.dispose();

    // Heavy prow ram bumper & circular Soviet star medallion
    const prowRam = markNamedPart(makeMesh(
        'prow_armored_ram',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.58 * S, 0.34 * S, 0.04 * S, 2, 2.3, 0.78)),
        matArmor
    ));
    prowRam.position.set(0, L.chineY + 0.18 * S, L.halfL - 0.06 * S);
    fuselagePivot.add(prowRam);

    const prowMedalGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.23 * S, 0.03 * S], [0.20 * S, 0.06 * S], [0, 0.06 * S]
    ], 16);
    prowMedalGeo.rotateX(Math.PI * 0.5);
    const prowMedal = makeMesh('prow_star_medallion', prowMedalGeo, matBrass);
    prowMedal.position.set(0, L.chineY + 0.22 * S, L.halfL + 0.10 * S);
    fuselagePivot.add(prowMedal);
    prowMedalGeo.dispose();
    mountSurfaceDecal('decal_prow_star', prowMedal, decalProwStarMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    // Chunky 1.5x hull rivets along armored flanks
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.035 * S, 6);
    rivetGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 6; i++) {
            const zR = (-0.30 + i * 0.12) * L.length;
            const rv = makeMesh(`hull_rivet_${tag}_${i}`, rivetGeo, matBrass, false);
            rv.position.set(sgn * (L.halfW + 0.048 * S), L.chineY + 0.30 * S, zR);
            fuselagePivot.add(rv);
        }
    }
    rivetGeo.dispose();

    // ---- 3. Grounding Landing Skids & Struts (Zero-Float Contact at y = 0) ----
    const skidLen = L.length * 0.68;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.13 * S, skidLen, 0.032 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.halfW * 0.66);
        const skid = markNamedPart(makeMesh(`landing_skid_${tag}`, skidGeo, matIron));
        skid.position.set(sx, 0.065 * S, -0.04 * S);
        fuselagePivot.add(skid);

        for (const [k, zFrac] of [-0.26, 0.0, 0.24].entries()) {
            const zPt = zFrac * L.length;
            makeStrutBetween(`skid_strut_${tag}_${k}`, [sx, 0.10 * S, zPt], [sgn * (L.halfW * 0.56), L.keelY + 0.10 * S, zPt], 0.042 * S, matIron, {
                embed: 0.025 * S, parent: fuselagePivot
            });
        }
    }
    skidGeo.dispose();

    // ---- 4. Open-Pillar 3-Sided Glazed Command Wheelhouse & Interior ----
    const bridgeW = L.hullW * 0.72;
    const bridgeHalfW = bridgeW * 0.5;
    const bridgeLen = L.bridgeFrontZ - L.bridgeRearZ;
    const bridgeMidZ = (L.bridgeFrontZ + L.bridgeRearZ) * 0.5;

    const bridgeFloor = makeMesh('bridge_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW + 0.08 * S, 0.10 * S, bridgeLen + 0.14 * S, 0.02 * S, 2, 2.4)), matIron);
    bridgeFloor.position.set(0, L.deckY + 0.02 * S, bridgeMidZ);
    const bridgeRearWall = makeMesh('bridge_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, L.bridgeRoofY - L.deckY, 0.16 * S, 0.022 * S, 2, 2.4)), matHull);
    bridgeRearWall.position.set(0, (L.deckY + L.bridgeRoofY) * 0.5, L.bridgeRearZ);
    const bridgeLowerApron = makeMesh('bridge_front_apron', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.28 * S, 0.16 * S, 0.02 * S, 2, 2.4)), matArmor);
    bridgeLowerApron.position.set(0, L.deckY + 0.16 * S, L.bridgeFrontZ - 0.04 * S);
    const bridgeRoof = markNamedPart(makeMesh('bridge_armored_roof', bakeConvexEdgeHighlight(makeRoundedBox(bridgeW + 0.18 * S, 0.14 * S, bridgeLen + 0.28 * S, 0.03 * S, 2, 2.4)), matArmor));
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.05 * S, bridgeMidZ + 0.04 * S);
    fuselagePivot.add(bridgeFloor, bridgeRearWall, bridgeLowerApron, bridgeRoof);

    // Corner mullions & central front mullion
    const winBotY = L.deckY + 0.26 * S;
    const winTopY = L.bridgeRoofY + 0.01 * S;
    for (const [idx, px, pz] of [
        [0, bridgeHalfW - 0.05 * S, L.bridgeFrontZ - 0.05 * S],
        [1, -bridgeHalfW + 0.05 * S, L.bridgeFrontZ - 0.05 * S],
        [2, 0, L.bridgeFrontZ - 0.05 * S],
        [3, bridgeHalfW - 0.05 * S, bridgeMidZ],
        [4, -bridgeHalfW + 0.05 * S, bridgeMidZ]
    ]) {
        makeStrutBetween(`bridge_mullion_${idx}`, [px, winBotY - 0.04 * S, pz], [px, winTopY + 0.04 * S, pz], 0.042 * S, matIron, {
            embed: 0.02 * S, parent: fuselagePivot
        });
    }

    // 3-sided armored bridge glass (aoOccluder = false so bridge interior stays bright & readable)
    const winH = winTopY - winBotY;
    const winMidY = (winBotY + winTopY) * 0.5;
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(bridgeW - 0.12 * S, winH, 0.03 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, winMidY, L.bridgeFrontZ - 0.05 * S);
    frontGlass.userData.aoOccluder = false;
    fuselagePivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`bridge_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.03 * S, winH, bridgeLen - 0.12 * S, 0.008 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sgn * (bridgeHalfW - 0.05 * S), winMidY, bridgeMidZ);
        sideGlass.userData.aoOccluder = false;
        fuselagePivot.add(sideGlass);
    }

    // Bridge interior: instrument console, brass ship's helm wheel, and leather captain seat
    const consoleMesh = makeMesh('bridge_instrument_console', makeRoundedBox(0.92 * S, 0.34 * S, 0.30 * S, 0.02 * S, 2, 2.4), matIron);
    consoleMesh.position.set(0, L.deckY + 0.24 * S, L.bridgeFrontZ - 0.28 * S);
    consoleMesh.userData.aoOccluder = false;
    fuselagePivot.add(consoleMesh);
    mountSurfaceDecal('decal_bridge_gauges', consoleMesh, decalConsoleMat, [0.76 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.005 * S
    });

    const helmPivot = mountPivotAtLocal('helm_wheel_pivot', fuselagePivot, [0, L.deckY + 0.48 * S, L.bridgeFrontZ - 0.44 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const helmRim = makeMesh('helm_brass_rim', new THREE.TorusGeometry(L.rHelm, 0.022 * S, 8, 18), matBrass, false);
    helmRim.userData.aoOccluder = false;
    helmPivot.add(helmRim);
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) / 4;
        const spoke = makeMesh(`helm_spoke_${k}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.rHelm * 2.1, 6), matBrass, false);
        spoke.rotation.z = ang;
        spoke.userData.aoOccluder = false;
        helmPivot.add(spoke);
    }

    const seatBase = makeMesh('captain_seat_base', makeRoundedBox(0.46 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4), matLeather, false);
    seatBase.position.set(0, L.deckY + 0.24 * S, bridgeMidZ - 0.14 * S);
    const seatBack = makeMesh('captain_seat_back', makeRoundedBox(0.44 * S, 0.46 * S, 0.12 * S, 0.03 * S, 2, 2.4), matLeather, false);
    seatBack.position.set(0, L.deckY + 0.48 * S, bridgeMidZ - 0.34 * S);
    seatBase.userData.aoOccluder = false;
    seatBack.userData.aoOccluder = false;
    fuselagePivot.add(seatBase, seatBack);

    // ---- 5. Ventral Articulated Bomb Bay & Internal Heavy Aerial Bomb ----
    const bayRecess = makeMesh('ventral_bomb_bay_housing', makeRecessedPanel(L.bayHalfW * 2.1, 0.20 * S, L.bayLen, 0.06 * S, 0.14 * S, 0.01 * S, { upAxis: '-y' }), matIron);
    bayRecess.position.set(0, L.keelY + 0.02 * S, L.bayZ);
    fuselagePivot.add(bayRecess);

    const bayDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayHalfW, 0.065 * S, L.bayLen * 0.94, 0.014 * S, 2, 2.5));
    const maxBayRad = 1.45;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayPivot = markNamedPart(mountPivotAtLocal(`bomb_bay_${side}_pivot`, fuselagePivot, [sgn * L.bayHalfW, L.keelY - 0.02 * S, L.bayZ], {
            role: 'hatch_hinge', axes: ['z'], limitsDeg: { z: sgn > 0 ? [0, 88] : [-88, 0] }, defaultOpenRatio: openAmount
        }));
        const bayOff = makeOffsetGroup(bayPivot, `bomb_bay_${side}_offset`, { rot: [0, 0, sgn * openAmount * maxBayRad] });
        const doorMesh = makeMesh(`bomb_bay_door_${side}`, bayDoorGeo, matArmor);
        doorMesh.position.set(-sgn * L.bayHalfW * 0.5, -0.02 * S, 0);
        bayOff.add(doorMesh);
    }
    bayDoorGeo.dispose();

    // Suspended Soviet FAT-500 aerial bomb inside the bay
    const bombGeo = makeLatheProfile([
        [0, -0.58 * S], [0.06 * S, -0.54 * S], [L.rBomb * 0.72, -0.28 * S],
        [L.rBomb, 0.08 * S], [L.rBomb * 0.92, 0.34 * S], [L.rBomb * 0.45, 0.52 * S], [0, 0.58 * S]
    ], 14);
    bombGeo.rotateX(Math.PI * 0.5);
    const bombDropY = L.keelY + 0.06 * S - openAmount * 0.16 * S;
    const bombBody = markNamedPart(makeMesh('internal_aerial_bomb', bombGeo, matIron));
    bombBody.position.set(0, bombDropY, L.bayZ);
    const bombStripe = makeMesh('bomb_hazard_stripe', new THREE.CylinderGeometry(L.rBomb + 0.008 * S, L.rBomb + 0.008 * S, 0.14 * S, 12), matArmor);
    bombStripe.rotation.x = Math.PI * 0.5;
    bombStripe.position.set(0, bombDropY, L.bayZ + 0.18 * S);
    const bombFinH = makeMesh('bomb_tail_fin_h', makeRoundedBox(L.rBomb * 2.1, 0.03 * S, 0.24 * S, 0.006 * S, 1, 2.5), matArmor);
    bombFinH.position.set(0, bombDropY, L.bayZ - 0.44 * S);
    const bombFinV = makeMesh('bomb_tail_fin_v', makeRoundedBox(0.03 * S, L.rBomb * 2.1, 0.24 * S, 0.006 * S, 1, 2.5), matArmor);
    bombFinV.position.set(0, bombDropY, L.bayZ - 0.44 * S);
    fuselagePivot.add(bombBody, bombStripe, bombFinH, bombFinV);
    bombGeo.dispose();

    // ---- 6. Twin Outrigger Diesel Nacelles, Exhaust Stacks & Counter-Rotating Propellers ----
    const nacelleGeo = makeLatheProfile([
        [0, -0.62 * S], [L.rNacelle * 0.58, -0.58 * S], [L.rNacelle, -0.34 * S],
        [L.rNacelle, 0.34 * S], [L.rNacelle * 0.72, 0.58 * S], [0, 0.62 * S]
    ], 14);
    nacelleGeo.rotateX(Math.PI * 0.5);
    const spinnerGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.10 * S, 0.10 * S], [0.05 * S, 0.20 * S], [0, 0.24 * S]
    ], 12);
    spinnerGeo.rotateX(-Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(0.11 * S, L.rProp * 0.94, 0.028 * S, 0.008 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nx = sgn * L.nacelleX;
        makeStrutBetween(`nacelle_pylon_upper_${side}`, [sgn * (L.halfW - 0.14 * S), L.deckY - 0.16 * S, L.nacelleZ], [nx, L.nacelleY + 0.08 * S, L.nacelleZ], 0.075 * S, matIron, {
            embed: 0.03 * S, parent: fuselagePivot
        });
        makeStrutBetween(`nacelle_pylon_lower_${side}`, [sgn * (L.halfW - 0.14 * S), L.chineY - 0.06 * S, L.nacelleZ], [nx, L.nacelleY - 0.10 * S, L.nacelleZ], 0.06 * S, matIron, {
            embed: 0.03 * S, parent: fuselagePivot
        });

        const nacelle = markNamedPart(makeMesh(`engine_nacelle_${side}`, nacelleGeo, matHull));
        nacelle.position.set(nx, L.nacelleY, L.nacelleZ);
        const cowlingBand = makeMesh(`nacelle_band_${side}`, new THREE.TorusGeometry(L.rNacelle + 0.01 * S, 0.035 * S, 8, 16), matArmor);
        cowlingBand.position.set(nx, L.nacelleY, L.nacelleZ + 0.18 * S);
        const intake = makeMesh(`nacelle_intake_${side}`, makeRecessedPanel(0.32 * S, 0.24 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S), matIron);
        intake.position.set(nx, L.nacelleY, L.nacelleZ + 0.58 * S);
        fuselagePivot.add(nacelle, cowlingBand, intake);

        // Twin angled diesel smokestacks per nacelle
        for (const [stIdx, zOff] of [-0.14 * S, 0.12 * S].entries()) {
            const stackBase = [nx + sgn * 0.10 * S, L.nacelleY + L.rNacelle * 0.80, L.nacelleZ + zOff];
            const stackTop = [nx + sgn * 0.22 * S, L.nacelleY + L.rNacelle + 0.42 * S, L.nacelleZ + zOff - 0.10 * S];
            makeStrutBetween(`exhaust_stack_${side}_${stIdx}`, stackBase, stackTop, 0.052 * S, matIron, {
                embed: 0.03 * S, parent: fuselagePivot
            });
            const emberTip = makeMesh(`exhaust_ember_${side}_${stIdx}`, new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.04 * S, 8), matGlow, false);
            emberTip.position.set(stackTop[0], stackTop[1], stackTop[2]);
            fuselagePivot.add(emberTip);
        }

        // Aft pusher propeller centered strictly at [0, 0, 0] inside prop_*_pivot
        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${side}_pivot`, fuselagePivot, [nx, L.nacelleY, L.nacelleZ - 0.64 * S], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: sgn > 0 ? 180 : -180, spinAxis: 'z' }
        }));
        const spinner = makeMesh(`prop_spinner_${side}`, spinnerGeo, matBrass);
        propPivot.add(spinner);
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const blade = makeMesh(`prop_blade_${side}_${b}`, bladeGeo, matSteel);
            blade.position.set(Math.cos(ang) * L.rProp * 0.5, Math.sin(ang) * L.rProp * 0.5, -0.04 * S);
            blade.rotation.set(0.24 * sgn, 0, ang - Math.PI * 0.5);
            propPivot.add(blade);
        }
        addSocket(`thruster_fx_${side === 'l' ? 1 : 2}`, fuselagePivot, [nx, L.nacelleY, L.nacelleZ - 0.78 * S], [0, Math.PI, 0], {
            accepts: ['vfx_thruster']
        });
    }
    nacelleGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();

    // ---- 7. Overhead Dirigible Suspension Rigging Frame & Mooring Yokes ----
    const rigHalfW = L.halfW * 0.72;
    const rigZ1 = L.bridgeRearZ - 0.10 * S;
    const rigZ2 = -L.halfL * 0.64;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rig_beam_${tag}`, [sgn * rigHalfW, L.rigTopY, rigZ2], [sgn * rigHalfW, L.rigTopY, rigZ1 + 0.72 * S], 0.058 * S, matIron, {
            embed: 0.03 * S, parent: fuselagePivot
        });
        makeStrutBetween(`rig_post_fwd_${tag}`, [sgn * (L.halfW * 0.84), L.deckY - 0.04 * S, L.bridgeFrontZ - 0.14 * S], [sgn * rigHalfW, L.rigTopY, rigZ1 + 0.66 * S], 0.048 * S, matIron, {
            embed: 0.03 * S, parent: fuselagePivot
        });
        makeStrutBetween(`rig_post_mid_${tag}`, [sgn * (L.halfW * 0.88), L.deckY - 0.04 * S, rigZ1 - 0.06 * S], [sgn * rigHalfW, L.rigTopY, rigZ1 - 0.06 * S], 0.048 * S, matIron, {
            embed: 0.03 * S, parent: fuselagePivot
        });
        makeStrutBetween(`rig_post_aft_${tag}`, [sgn * (L.halfW * 0.74), L.deckY - 0.06 * S, rigZ2], [sgn * rigHalfW, L.rigTopY, rigZ2], 0.048 * S, matIron, {
            embed: 0.03 * S, parent: fuselagePivot
        });
    }
    for (const [yIdx, yz] of [rigZ1 + 0.62 * S, rigZ2 + 0.08 * S].entries()) {
        makeStrutBetween(`rig_cross_yoke_${yIdx}`, [-rigHalfW, L.rigTopY, yz], [rigHalfW, L.rigTopY, yz], 0.062 * S, matIron, {
            embed: 0.03 * S, parent: fuselagePivot
        });
        const shackle = makeMesh(`suspension_shackle_${yIdx}`, new THREE.TorusGeometry(0.14 * S, 0.034 * S, 8, 16), matBrass);
        shackle.position.set(0, L.rigTopY + 0.12 * S, yz);
        fuselagePivot.add(shackle);
    }

    // ---- 8. Stern Rudder Fin & Back-3/4 Detailing ----
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.chineY + 0.24 * S, -L.halfL + 0.04 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.96 * S, 0.66 * S, 0.02 * S, 2, 2.4, 0.78));
    const rudderMesh = makeMesh('stern_rudder_fin', rudderGeo, matArmor);
    rudderMesh.position.set(0, 0.08 * S, -0.32 * S);
    rudderPivot.add(rudderMesh);
    rudderGeo.dispose();

    const sternHatch = makeMesh('stern_bulkhead_hatch', makeRecessedPanel(0.56 * S, 0.62 * S, 0.08 * S, 0.04 * S, 0.035 * S, 0.01 * S), matIron);
    sternHatch.rotation.y = Math.PI;
    sternHatch.position.set(0, L.deckY - 0.28 * S, -L.halfL + 0.10 * S);
    fuselagePivot.add(sternHatch);

    // ---- 9. Optional Aft Dorsal Flak Turret (`hasDorsalTurret` Structure Knob) ----
    if (hasDorsalTurret) {
        const turret = buildElevatedTurret(fuselagePivot, {
            scale: S, baseY: L.deckY - 0.02 * S, turretZ: L.turretZ,
            cockpitRoofY: L.bridgeRoofY, driverSeatZ: bridgeMidZ,
            barrelOffsetZ: 0.14 * S, trunnionHeight: 0.24 * S, cradleHalfW: 0.24 * S, recoilStroke: 0.18 * S
        }, { frame: matIron, trim: matBrass, armor: matArmor });

        const receiverW = Math.min(0.36 * S, turret.cradleInnerHalfW * 1.85);
        const receiver = makeMesh('flak_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.22 * S, 0.52 * S, 0.024 * S, 2, 2.4)), matIron);
        receiver.position.set(0, 0.02 * S, 0.02 * S);
        turret.barrelPitch.add(receiver);

        const ammoDrumGeo = makeLatheProfile([
            [0, -0.09 * S], [0.16 * S, -0.09 * S], [0.17 * S, 0], [0.16 * S, 0.09 * S], [0, 0.09 * S]
        ], 12);
        ammoDrumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('flak_ammo_drum', ammoDrumGeo, matArmor);
        ammoDrum.position.set(receiverW * 0.5 + 0.09 * S, 0.02 * S, -0.04 * S);
        turret.barrelPitch.add(ammoDrum);
        ammoDrumGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.22 * S], [0.044 * S, 0.24 * S],
            [0.038 * S, 0.92 * S], [0.056 * S, 0.94 * S], [0.056 * S, 1.04 * S], [0, 1.04 * S]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrel = markNamedPart(makeMesh('flak_cannon_barrel', barrelGeo, matSteel));
        barrel.position.set(0, 0.03 * S, 0.22 * S);
        turret.recoilPivot.add(barrel);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.03 * S, 1.28 * S], [0, 0, 0], {
            accepts: ['vfx_muzzle']
        });
    }

    // ---- 10. Hero Asymmetric Details (Starboard Searchlight + Radio Mast, Port Boarding Ladder + Pressure Tank) ----
    // Starboard (-X) swiveling searchlight on bridge roof corner
    const slPivot = markNamedPart(mountPivotAtLocal('searchlight_pivot', fuselagePivot, [-bridgeHalfW * 0.72, L.bridgeRoofY + 0.11 * S, L.bridgeFrontZ - 0.16 * S], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-60, 60] }
    }));
    const slHousingGeo = makeLatheProfile([
        [0, -0.18 * S], [0.10 * S, -0.16 * S], [L.rSearchlight, -0.02 * S],
        [L.rSearchlight * 1.06, 0.12 * S], [0, 0.12 * S]
    ], 14);
    slHousingGeo.rotateX(Math.PI * 0.5);
    const slHousing = makeMesh('searchlight_housing', slHousingGeo, matIron);
    slHousing.position.set(0, 0.16 * S, 0);
    const slLens = makeMesh('searchlight_lens', new THREE.CylinderGeometry(L.rSearchlight * 0.88, L.rSearchlight * 0.88, 0.03 * S, 14), matGlow, false);
    slLens.rotation.x = Math.PI * 0.5;
    slLens.position.set(0, 0.16 * S, 0.13 * S);
    makeStrutBetween('searchlight_yoke', [0, -0.02 * S, 0], [0, 0.14 * S, 0], 0.032 * S, matBrass, { embed: 0.02 * S, parent: slPivot });
    slPivot.add(slHousing, slLens);
    slHousingGeo.dispose();

    // Starboard (-X) dorsal radio mast & red navigation beacon
    makeStrutBetween('radio_antenna_mast', [-bridgeHalfW * 0.68, L.bridgeRoofY + 0.08 * S, L.bridgeRearZ + 0.16 * S], [-bridgeHalfW * 0.68, L.rigTopY + 0.34 * S, L.bridgeRearZ + 0.16 * S], [0.026 * S, 0.012 * S], matSteel, {
        embed: 0.03 * S, parent: fuselagePivot
    });
    const beaconDome = makeMesh('dorsal_nav_beacon', new THREE.SphereGeometry(0.068 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(0, L.bridgeRoofY + 0.15 * S, bridgeMidZ);
    fuselagePivot.add(beaconDome);

    // Port (+X) exterior boarding ladder & brass pressure tank
    const ladderX = L.halfW + 0.07 * S;
    for (const zOff of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`boarding_rail_${zOff > 0 ? 'f' : 'r'}`, [ladderX, L.keelY + 0.14 * S, L.bridgeRearZ - 0.38 * S + zOff], [ladderX, L.deckY + 0.12 * S, L.bridgeRearZ - 0.38 * S + zOff], 0.018 * S, matIron, {
            embed: 0.02 * S, parent: fuselagePivot
        });
    }
    for (let r = 0; r < 4; r++) {
        const ry = L.keelY + (0.28 + r * 0.24) * S;
        makeStrutBetween(`boarding_rung_${r}`, [ladderX, ry, L.bridgeRearZ - 0.54 * S], [ladderX, ry, L.bridgeRearZ - 0.22 * S], 0.014 * S, matBrass, {
            embed: 0.015 * S, parent: fuselagePivot
        });
    }

    const tankGeo = makeLatheProfile([
        [0, -0.34 * S], [0.11 * S, -0.30 * S], [0.13 * S, -0.20 * S],
        [0.13 * S, 0.20 * S], [0.11 * S, 0.30 * S], [0, 0.34 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const pressureTank = makeMesh('port_pressure_tank', tankGeo, matBrass);
    pressureTank.position.set(L.halfW + 0.08 * S, L.deckY - 0.12 * S, L.turretZ + 0.52 * S);
    fuselagePivot.add(pressureTank);
    tankGeo.dispose();

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('driver_seat', fuselagePivot, [0, L.deckY + 0.34 * S, bridgeMidZ - 0.14 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addAutoCollider(fuselagePivot, { name: 'col_gondola_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_nacelle_l', type: 'box', parentNode: fuselagePivot,
        center: [L.nacelleX, L.nacelleY, L.nacelleZ], halfExtents: [0.42 * S, 0.42 * S, 0.72 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_nacelle_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.nacelleX, L.nacelleY, L.nacelleZ], halfExtents: [0.42 * S, 0.42 * S, 0.72 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_rigging_yoke', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.bridgeRoofY + L.rigTopY) * 0.5, -0.10 * S], halfExtents: [L.halfW * 0.76, 0.42 * S, L.length * 0.38], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number((L.length * 2.4).toFixed(4)),
            cabinClearance: Number(L.skidH.toFixed(4))
        }
    });
}