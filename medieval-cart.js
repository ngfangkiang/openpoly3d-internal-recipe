// Asset: medieval_cart | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Stylized medieval wooden merchant cart with spoked wheels, drop tailgate, toggleable canopy, cargo, and hanging lantern.

export const meta = {
    id: 'medieval_cart',
    name: 'Medieval Merchant Cart',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_tailgate'],
    sceneTags: ['medieval', 'cart', 'wagon', 'merchant', 'wooden', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'tavern_crimson', 'ranger_forest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.55, min: 2.15, max: 2.95, step: 0.20 },
        hasCanvasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Covered Cart', values: { colorway: 'royal_oak', accentColor: '', bedLength: 2.55, hasCanvasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Cart', values: { colorway: 'ranger_forest', accentColor: '', bedLength: 2.15, hasCanvasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Merchant Wagon', values: { colorway: 'tavern_crimson', accentColor: '', bedLength: 2.95, hasCanvasCanopy: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Lantern Watch', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', bedLength: 2.35, hasCanvasCanopy: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Flatbed Unload', values: { colorway: 'tavern_crimson', accentColor: '#D4A24C', bedLength: 2.75, hasCanvasCanopy: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_tavern', 'medieval_wooden_barrel_cluster', 'medieval_market_stall', 'medieval_draft_horse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'tavern_crimson', 'ranger_forest'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.15, 2.95, 2.55);
    const hasCanvasCanopy = options.hasCanvasCanopy !== undefined ? Boolean(options.hasCanvasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasCanvasCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#654022', canvas: '#F3E8D2', trim: '#2F5FA8', leather: '#5A3A22', light: '#FF9E2C' },
        tavern_crimson: { wood: '#8B5630', woodDark: '#523018', canvas: '#EFE2CB', trim: '#B8333F', leather: '#4C2E1B', light: '#FFB347' },
        ranger_forest: { wood: '#7D5E3C', woodDark: '#4D3721', canvas: '#DCE4D3', trim: '#3B7A54', leather: '#4B3624', light: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const lightHex = resolveHex(accentColor, pal.light);
    const trimHex = resolveHex(accentColor, pal.trim);

    const bedLen = bedLength * S;
    const bedW = 1.28 * S;
    const rWheel = 0.44 * S;
    const deckY = 0.68 * S;
    const deckThick = 0.075 * S;
    const railH = 0.54 * S;
    const L = strictLayout({
        S, bedLen, bedW, rWheel,
        tireW: 0.13 * S,
        rHub: 0.095 * S,
        deckY, deckThick, railH,
        deckTopY: deckY + deckThick * 0.5,
        wallTopY: deckY + deckThick * 0.5 + railH,
        frontAxleZ: bedLen * 0.30,
        rearAxleZ: -bedLen * 0.31,
        trackHalfW: 0.90 * S,
        shaftLen: 1.28 * S,
        canopyArchH: 0.88 * S,
        hasCanvasCanopy
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodWheel = makeMat('mat_cart_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal' });
    const matIronWheel = makeMat('mat_cart_wheel_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrassWheel = makeMat('mat_cart_wheel_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matCanvas = makeMat('mat_cart_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matBanner = makeMat('mat_cart_banner', 'cloth_accent', { color: trimHex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cart_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matSack = makeMat('mat_cart_sack', 'cloth_accent', { color: '#C8AE82', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_cart_glass', 'glass_clear', { color: '#FFF2CC', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_cart_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', { bgColor: pal.woodDark, primaryColor: trimHex, accentColor: '#D4A24C' });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('GUILD CO.', w * 0.5, h * 0.88, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const lx = rHex(applied.accentColor, p.light);
        const tx = rHex(applied.accentColor, p.trim);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.wood);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_canvas) matByName.mat_cart_canvas.color.set(p.canvas);
        if (matByName.mat_cart_banner) matByName.mat_cart_banner.color.set(tx);
        if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
        if (matByName.mat_cart_lantern_glow) {
            matByName.mat_cart_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_cart_lantern_glow, lx, 0.28);
            setNightEmissive(matByName.mat_cart_lantern_glow, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Undercarriage Stringers, Bolsters & Draft Shafts
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.bedLen + 0.08 * S, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = makeMesh(`chassis_stringer_${tag}`, stringerGeo, matWoodDark);
        beam.position.set(sgn * (L.bedW * 0.36), L.deckY - 0.07 * S, 0);
        chassisPivot.add(beam);
    }
    stringerGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.14 * S, 0.14 * S, 0.02 * S, 2, 2.4));
    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        const bolster = makeMesh(`axle_bolster_${axleTag}`, bolsterGeo, matWoodDark);
        bolster.position.set(0, (L.rWheel + L.deckY - 0.06 * S) * 0.5, zPos);
        chassisPivot.add(bolster);
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`axle_brace_${axleTag}${tag}`, [sgn * L.bedW * 0.36, L.deckY - 0.08 * S, zPos], [sgn * L.bedW * 0.44, L.rWheel, zPos], 0.026 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        }
    }
    bolsterGeo.dispose();

    const frontZ = L.bedLen * 0.5;
    const rearZ = -L.bedLen * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shaftPts = [
            [sgn * 0.36 * S, L.deckY - 0.08 * S, frontZ - 0.14 * S],
            [sgn * 0.38 * S, L.deckY - 0.04 * S, frontZ + L.shaftLen * 0.35],
            [sgn * 0.35 * S, L.deckY + 0.04 * S, frontZ + L.shaftLen * 0.72],
            [sgn * 0.33 * S, L.deckY + 0.06 * S, frontZ + L.shaftLen]
        ];
        const shaftGeo = makeTaperedTube(shaftPts, [0.042 * S, 0.038 * S, 0.032 * S, 0.026 * S], 12, 8);
        chassisPivot.add(markNamedPart(makeMesh(`draft_shaft_${tag}`, shaftGeo, matWoodDark)));
        shaftGeo.dispose();

        const ferruleGeo = makeLatheProfile([[0, 0], [0.031 * S, 0], [0.031 * S, 0.09 * S], [0, 0.09 * S]], 10);
        ferruleGeo.rotateX(Math.PI * 0.5);
        const ferrule = makeMesh(`shaft_ferrule_${tag}`, ferruleGeo, matIron);
        ferrule.position.set(sgn * 0.33 * S, L.deckY + 0.06 * S, frontZ + L.shaftLen - 0.06 * S);
        chassisPivot.add(ferrule);
        ferruleGeo.dispose();
    }
    const whiffle = makeMesh('front_whiffletree', bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.065 * S, 0.08 * S, 0.014 * S, 2, 2.4)), matWood);
    whiffle.position.set(0, L.deckY - 0.01 * S, frontZ + 0.30 * S);
    chassisPivot.add(whiffle);

    // 2. Multi-Plank Deck, Front Headboard & Side Slatted Walls
    const plankCount = 5;
    const plankW = (L.bedW - 0.08 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW - 0.008 * S, L.deckThick, L.bedLen, 0.012 * S, 2, 2.4));
    for (let i = 0; i < plankCount; i++) {
        const px = -L.bedW * 0.5 + 0.04 * S + plankW * (i + 0.5);
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckY + (rand() - 0.5) * 0.005 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, 0.095 * S, 0.06 * S, 0.014 * S, 2, 2.4));
    const frontApron = makeMesh('deck_apron_front', apronGeo, matWoodDark);
    frontApron.position.set(0, L.deckY - 0.01 * S, frontZ + 0.015 * S);
    const rearApron = makeMesh('deck_apron_rear', apronGeo, matWoodDark);
    rearApron.position.set(0, L.deckY - 0.01 * S, rearZ - 0.015 * S);
    chassisPivot.add(frontApron, rearApron);
    apronGeo.dispose();

    const headboard = markNamedPart(makeMesh('front_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.02 * S, L.railH * 0.92, 0.075 * S, 0.016 * S, 2, 2.4)), matWood));
    headboard.position.set(0, L.deckTopY + L.railH * 0.45, frontZ - 0.025 * S);
    chassisPivot.add(headboard);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.railH + 0.09 * S, 0.068 * S, 0.014 * S, 2, 2.4));
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.115 * S, L.bedLen + 0.02 * S, 0.011 * S, 2, 2.4));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.railH + 0.04 * S, 0.042 * S, 0.004 * S, 1, 2.6));
    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.34 * S, 0.72 * S, 0.008 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 6, 6);

    const postZs = [frontZ - 0.06 * S, L.bedLen * 0.16, -L.bedLen * 0.16, rearZ + 0.06 * S];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.bedW * 0.5 - 0.025 * S);
        postZs.forEach((pz, idx) => {
            const post = makeMesh(`side_post_${tag}_${idx + 1}`, postGeo, matWoodDark);
            post.position.set(wallX, L.deckTopY + L.railH * 0.48, pz);
            chassisPivot.add(post);
            if (idx === 0 || idx === 3) {
                const strap = makeMesh(`corner_iron_strap_${tag}_${idx + 1}`, strapGeo, matIron);
                strap.position.set(wallX + sgn * 0.036 * S, L.deckTopY + L.railH * 0.48, pz);
                chassisPivot.add(strap);
                for (const ry of [0.14, 0.46, 0.80]) {
                    const riv = makeMesh(`rivet_${tag}_${idx}_${Math.round(ry * 10)}`, rivetGeo, matBrass, false);
                    riv.position.set(wallX + sgn * 0.048 * S, L.deckTopY + L.railH * ry, pz);
                    chassisPivot.add(riv);
                }
            }
        });
        for (let r = 0; r < 3; r++) {
            const rail = makeMesh(`side_rail_${tag}_${r + 1}`, sideRailGeo, r === 1 ? matWood : matWoodDark);
            rail.position.set(wallX - sgn * 0.012 * S, L.deckTopY + (0.12 + r * 0.19) * S, 0);
            chassisPivot.add(rail);
        }
        const signBoard = makeMesh(`side_heraldry_plaque_${tag}`, signBoardGeo, matWood);
        signBoard.position.set(wallX + sgn * 0.032 * S, L.deckTopY + L.railH * 0.52, 0);
        chassisPivot.add(signBoard);
        mountSurfaceDecal(`heraldry_decal_${tag}`, signBoard, matHeraldry, [0.64 * S, 0.28 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
        });
    }
    postGeo.dispose();
    sideRailGeo.dispose();
    strapGeo.dispose();
    signBoardGeo.dispose();
    rivetGeo.dispose();

    // 3. Driver Bench, Leather Cushion & Footboard
    const seatZ = frontZ - 0.28 * S;
    const seatY = L.wallTopY - 0.04 * S;
    const bench = markNamedPart(makeMesh('driver_bench', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.04 * S, 0.065 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matWood));
    bench.position.set(0, seatY, seatZ);
    const cushion = makeMesh('driver_cushion', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.72, 0.075 * S, 0.29 * S, 0.026 * S, 2, 2.25)), matLeather);
    cushion.position.set(0, seatY + 0.058 * S, seatZ);
    const footboard = makeMesh('driver_footboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, 0.045 * S, 0.22 * S, 0.01 * S, 2, 2.5)), matWoodDark);
    footboard.position.set(0, L.deckTopY + 0.16 * S, frontZ + 0.10 * S);
    footboard.rotation.x = 0.28;
    chassisPivot.add(bench, cushion, footboard);

    // 4. Articulated Drop-Down Rear Tailgate
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.deckTopY, rearZ + 0.025 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.42, 0, 0] });
    const tgW = L.bedW - 0.14 * S;
    const tgPanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(tgW, L.railH * 0.88, 0.055 * S, 0.012 * S, 2, 2.4)), matWood);
    tgPanel.position.set(0, L.railH * 0.44, 0);
    const tgTopBar = makeMesh('tailgate_top_bar', bakeConvexEdgeHighlight(makeRoundedBox(tgW + 0.02 * S, 0.065 * S, 0.072 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    tgTopBar.position.set(0, L.railH * 0.88, 0);
    tailgateOffset.add(tgPanel, tgTopBar);
    const tgHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, L.railH * 0.72, 0.018 * S, 0.004 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`tailgate_iron_hinge_${sgn > 0 ? 'l' : 'r'}`, tgHingeGeo, matIron);
        hinge.position.set(sgn * tgW * 0.34, L.railH * 0.38, -0.032 * S);
        tailgateOffset.add(hinge);
    }
    tgHingeGeo.dispose();

    // 5. Toggleable Arched Canvas Canopy
    if (hasCanvasCanopy) {
        const hoopCount = 4;
        const zStart = frontZ - 0.38 * S;
        const zEnd = rearZ + 0.08 * S;
        const hoopHalfW = L.bedW * 0.5 + 0.02 * S;
        const hoopBaseY = L.wallTopY - 0.04 * S;
        for (let i = 0; i < hoopCount; i++) {
            const t = i / (hoopCount - 1);
            const hz = zStart + (zEnd - zStart) * t;
            const archPts = [];
            for (let k = 0; k <= 10; k++) {
                const ang = (k / 10) * Math.PI;
                archPts.push([Math.cos(ang) * hoopHalfW, hoopBaseY + Math.sin(ang) * L.canopyArchH, hz]);
            }
            const hoopGeo = makeTaperedTube(archPts, 0.024 * S, 14, 7);
            chassisPivot.add(makeMesh(`canopy_hoop_${i + 1}`, hoopGeo, matWoodDark));
            hoopGeo.dispose();
        }
        makeStrutBetween('canopy_ridge_pole', [0, hoopBaseY + L.canopyArchH - 0.01 * S, zStart + 0.05 * S], [0, hoopBaseY + L.canopyArchH - 0.01 * S, zEnd - 0.05 * S], 0.024 * S, matWoodDark, { embed: 0.015 * S, parent: chassisPivot });

        const canopyProfile = [];
        const arcSegs = 12;
        const outerR = hoopHalfW + 0.038 * S;
        const innerR = hoopHalfW + 0.008 * S;
        for (let k = 0; k <= arcSegs; k++) {
            const ang = (k / arcSegs) * Math.PI;
            canopyProfile.push([Math.cos(ang) * outerR, Math.sin(ang) * (L.canopyArchH + 0.035 * S)]);
        }
        for (let k = arcSegs; k >= 0; k--) {
            const ang = (k / arcSegs) * Math.PI;
            canopyProfile.push([Math.cos(ang) * innerR, Math.sin(ang) * (L.canopyArchH + 0.006 * S)]);
        }
        const canopyPath = [
            [0, hoopBaseY, zStart + 0.07 * S],
            [0, hoopBaseY, zStart + (zEnd - zStart) * 0.25],
            [0, hoopBaseY, (zStart + zEnd) * 0.5],
            [0, hoopBaseY, zStart + (zEnd - zStart) * 0.75],
            [0, hoopBaseY, zEnd - 0.07 * S]
        ];
        const canopyStations = [
            { t: 0.0, profile: canopyProfile, scaleX: 1.02, scaleY: 1.02 },
            { t: 0.25, profile: canopyProfile, scaleX: 0.99, scaleY: 0.985 },
            { t: 0.50, profile: canopyProfile, scaleX: 1.01, scaleY: 1.01 },
            { t: 0.75, profile: canopyProfile, scaleX: 0.99, scaleY: 0.985 },
            { t: 1.0, profile: canopyProfile, scaleX: 1.02, scaleY: 1.02 }
        ];
        const tarpGeo = makeLoftSurface(canopyPath, canopyStations, { tubularSeg: 16, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        chassisPivot.add(markNamedPart(makeMesh('canopy_canvas_tarp', tarpGeo, matCanvas)));
        tarpGeo.dispose();

        const valanceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.98, 0.14 * S, 0.036 * S, 0.01 * S, 2, 2.3));
        const frontValance = makeMesh('canopy_front_valance', valanceGeo, matBanner);
        frontValance.position.set(0, hoopBaseY + L.canopyArchH - 0.12 * S, zStart + 0.06 * S);
        const rearValance = makeMesh('canopy_rear_valance', valanceGeo, matBanner);
        rearValance.position.set(0, hoopBaseY + L.canopyArchH - 0.12 * S, zEnd - 0.06 * S);
        chassisPivot.add(frontValance, rearValance);
        valanceGeo.dispose();
    }

    // 6. Cargo Load (Oak Barrel, Supply Crate & Grain Sacks)
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.22 * S, 0.15 * S], [0.23 * S, 0.28 * S],
        [0.22 * S, 0.41 * S], [0.18 * S, 0.54 * S], [0, 0.54 * S]
    ], 14);
    const barrel = markNamedPart(makeMesh('cargo_oak_barrel', barrelGeo, matWood));
    barrel.position.set(0.28 * S, L.deckTopY - 0.005 * S, rearZ + 0.46 * S);
    chassisPivot.add(barrel);
    barrelGeo.dispose();

    const hoopRingGeo = new THREE.TorusGeometry(0.228 * S, 0.012 * S, 6, 16);
    hoopRingGeo.rotateX(Math.PI * 0.5);
    for (const [idx, hy] of [[1, 0.13 * S], [2, 0.41 * S]]) {
        const bHoop = makeMesh(`barrel_iron_hoop_${idx}`, hoopRingGeo, matIron);
        bHoop.position.set(0.28 * S, L.deckTopY + hy, rearZ + 0.46 * S);
        chassisPivot.add(bHoop);
    }
    hoopRingGeo.dispose();

    const crate = markNamedPart(makeMesh('cargo_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.40 * S, 0.48 * S, 0.02 * S, 2, 2.4)), matWoodDark));
    crate.position.set(-0.26 * S, L.deckTopY + 0.195 * S, rearZ + 0.50 * S);
    crate.rotation.y = 0.08;
    chassisPivot.add(crate);

    const sackGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 10, amp: 0.09, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.35, seed: 41 });
    const sack1 = makeMesh('cargo_grain_sack_1', sackGeo, matSack);
    sack1.position.set(0.14 * S, L.deckTopY + 0.14 * S, 0.04 * S);
    sack1.rotation.y = -0.24;
    const sack2 = makeMesh('cargo_grain_sack_2', sackGeo, matSack);
    sack2.position.set(-0.22 * S, L.deckTopY + 0.14 * S, 0.14 * S);
    sack2.rotation.y = 0.35;
    chassisPivot.add(sack1, sack2);
    sackGeo.dispose();

    // 7. Hero Asymmetric Accents: Hanging Brass Lantern (+X Front) & Strapped Satchel (-X Side)
    const hookPts = [
        [L.bedW * 0.5 - 0.02 * S, L.wallTopY - 0.05 * S, frontZ - 0.06 * S],
        [L.bedW * 0.5 + 0.09 * S, L.wallTopY + 0.18 * S, frontZ - 0.03 * S],
        [L.bedW * 0.5 + 0.18 * S, L.wallTopY + 0.34 * S, frontZ + 0.02 * S],
        [L.bedW * 0.5 + 0.18 * S, L.wallTopY + 0.28 * S, frontZ + 0.04 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.015 * S, 10, 6);
    chassisPivot.add(makeMesh('lantern_iron_bracket', hookGeo, matIron));
    hookGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [L.bedW * 0.5 + 0.18 * S, L.wallTopY + 0.28 * S, frontZ + 0.04 * S], {
        role: 'lantern_sway', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.024 * S, -0.02 * S], [0.095 * S, -0.08 * S], [0.075 * S, -0.10 * S], [0, -0.10 * S]], 8);
    const lanternBaseGeo = makeLatheProfile([[0, -0.24 * S], [0.075 * S, -0.24 * S], [0.085 * S, -0.28 * S], [0.045 * S, -0.31 * S], [0, -0.31 * S]], 8);
    const lanternGlassGeo = makeLatheProfile([[0, -0.095 * S], [0.068 * S, -0.095 * S], [0.062 * S, -0.245 * S], [0, -0.245 * S]], 8);
    const lanternCoreGeo = new THREE.OctahedronGeometry(0.038 * S, 1);
    const lanternCore = makeMesh('lantern_flame_core', lanternCoreGeo, matLanternGlow, false);
    lanternCore.position.set(0, -0.175 * S, 0);
    lanternPivot.add(
        makeMesh('lantern_brass_cap', lanternCapGeo, matBrass),
        makeMesh('lantern_brass_base', lanternBaseGeo, matBrass),
        makeMesh('lantern_glass_housing', lanternGlassGeo, matGlass, false),
        lanternCore
    );
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();

    const satchel = makeMesh('side_leather_satchel', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.28 * S, 0.024 * S, 2, 2.3)), matLeather);
    satchel.position.set(-L.bedW * 0.5 - 0.055 * S, L.deckTopY + L.railH * 0.50, rearZ + 0.42 * S);
    satchel.rotation.z = 0.06;
    const satchelBuckle = makeMesh('side_satchel_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.048 * S, 0.052 * S, 0.005 * S, 1, 2.5)), matBrass);
    satchelBuckle.position.set(-L.bedW * 0.5 - 0.11 * S, L.deckTopY + L.railH * 0.48, rearZ + 0.42 * S);
    chassisPivot.add(satchel, satchelBuckle);

    // 8. Four Sculpted Spoked Wooden Wheels (Radial-X AO, Zeroed Wheel Pivots)
    const rRimOut = L.rWheel - 0.018 * S;
    const rRimIn = L.rWheel - 0.088 * S;
    const halfTW = L.tireW * 0.5;
    const felloeGeo = makeLatheProfile([
        [rRimIn, -halfTW], [rRimOut, -halfTW], [rRimOut, halfTW], [rRimIn, halfTW], [rRimIn, -halfTW]
    ], 22);
    felloeGeo.rotateZ(-Math.PI * 0.5);

    const ironTireGeo = makeLatheProfile([
        [rRimOut - 0.004 * S, -halfTW * 1.04], [L.rWheel, -halfTW * 0.96],
        [L.rWheel, halfTW * 0.96], [rRimOut - 0.004 * S, halfTW * 1.04],
        [rRimOut - 0.004 * S, -halfTW * 1.04]
    ], 22);
    ironTireGeo.rotateZ(-Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rHub * 0.78, -0.095 * S], [L.rHub, -0.055 * S],
        [L.rHub, 0.055 * S], [L.rHub * 0.78, 0.095 * S], [0, 0.095 * S]
    ], 14);
    hubGeo.rotateZ(-Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0.085 * S], [L.rHub * 0.55, 0.085 * S], [L.rHub * 0.42, 0.125 * S], [0, 0.125 * S]
    ], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const spokeLen = (rRimIn + 0.025 * S) - (L.rHub - 0.025 * S);
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, spokeLen, 0.042 * S, 0.009 * S, 1, 2.4));

    const buildSpokedWheel = (prefix, parentPivot, sgn) => {
        parentPivot.add(
            makeMesh(`${prefix}_felloe`, felloeGeo, matWoodWheel),
            makeMesh(`${prefix}_iron_tire`, ironTireGeo, matIronWheel),
            makeMesh(`${prefix}_hub`, hubGeo, matWoodWheel)
        );
        const cap = makeMesh(`${prefix}_linchpin`, hubCapGeo, matBrassWheel);
        if (sgn < 0) cap.rotation.y = Math.PI;
        parentPivot.add(cap);

        const spokeCount = 6;
        const spokeMidR = (rRimIn + L.rHub) * 0.5;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const spoke = makeMesh(`${prefix}_spoke_${i + 1}`, spokeGeo, matWoodWheel);
            spoke.position.set(0, Math.cos(ang) * spokeMidR, Math.sin(ang) * spokeMidR);
            spoke.rotation.x = ang;
            parentPivot.add(spoke);
        }
    };

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-20, 20] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildSpokedWheel(`wheel_${axleTag}${side}`, wPivot, sgn);
        }
    }
    felloeGeo.dispose();
    ironTireGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, seatY + 0.095 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', chassisPivot, [0, L.deckY + 0.06 * S, frontZ + L.shaftLen * 0.85], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [0.24 * S, L.deckTopY, 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.24 * S, L.deckTopY, 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_draft_shafts', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY, frontZ + L.shaftLen * 0.5],
        halfExtents: [0.42 * S, 0.10 * S, L.shaftLen * 0.5],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}