// Asset: horse_carriage | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Royal stagecoach horse carriage with 4 spoked steering/rolling wheels, C-spring undercarriage,
// coachman box, recessed hollow cabin with hinged heraldic doors, brass coach lanterns, and roof luggage.

export const meta = {
    id: 'horse_carriage',
    name: 'Horse Carriage',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_seating'],
    sceneTags: ['vehicle', 'carriage', 'stagecoach', 'royal', 'medieval', 'victorian', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'victorian_noir', 'emerald_noble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinLength: { type: 'number', group: 'proportion', default: 2.24, min: 1.96, max: 2.52, step: 0.14 },
        hasRoofLuggage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Crimson Coach', values: { colorway: 'royal_crimson', accentColor: '', cabinLength: 2.24, hasRoofLuggage: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Brougham', values: { colorway: 'emerald_noble', accentColor: '', cabinLength: 1.96, hasRoofLuggage: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Coach Open', values: { colorway: 'royal_crimson', accentColor: '', cabinLength: 2.52, hasRoofLuggage: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Lantern Coach', values: { colorway: 'victorian_noir', accentColor: '#FF9E2C', cabinLength: 2.24, hasRoofLuggage: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Noble Estate Open', values: { colorway: 'emerald_noble', accentColor: '#FFD166', cabinLength: 2.38, hasRoofLuggage: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_destrier_mount', 'cobblestone_carriage_road', 'coachman_driver_character', 'victorian_street_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeVaultedChestBox, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'victorian_noir', 'emerald_noble'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinLength = clamp(options.cabinLength, 1.96, 2.52, 2.24);
    const hasRoofLuggage = options.hasRoofLuggage !== undefined ? Boolean(options.hasRoofLuggage) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinLength, hasRoofLuggage, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: { body: '#8C2332', roof: '#2A2328', wood: '#8B5A32', leather: '#5A3620', velvet: '#A62B3A', brass: '#D4A24C', iron: '#353B44', lantern: '#FF9E2C' },
        victorian_noir: { body: '#262A34', roof: '#1A1D24', wood: '#5E3D24', leather: '#3F2718', velvet: '#6D2338', brass: '#C99B49', iron: '#2B3038', lantern: '#FF9E2C' },
        emerald_noble: { body: '#245842', roof: '#1F2A26', wood: '#8C5E36', leather: '#593A22', velvet: '#8E2F3D', brass: '#D8AB52', iron: '#343A42', lantern: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const halfCabL = cabinLength * 0.5 * S;
    const L = strictLayout({
        S,
        cabinLen: cabinLength * S,
        halfCabL,
        cabinW: 1.48 * S,
        cabinHalfW: 0.74 * S,
        cabinFloorY: 0.78 * S,
        beltlineY: 1.44 * S,
        roofY: 2.16 * S,
        wallThick: 0.075 * S,
        doorFrontZ: 0.36 * S,
        doorRearZ: -0.36 * S,
        doorW: 0.72 * S,
        doorBotY: 0.82 * S,
        rRearWheel: 0.62 * S,
        rFrontWheel: 0.46 * S,
        wheelW: 0.11 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: halfCabL + 0.58 * S,
        rearAxleZ: -(halfCabL + 0.14 * S),
        coachBoxZ: halfCabL + 0.42 * S,
        coachSeatY: 1.46 * S,
        shaftStartZ: halfCabL + 0.62 * S,
        shaftEndZ: halfCabL + 2.16 * S,
        shaftY: 0.62 * S,
        shaftSpanHalfW: 0.46 * S,
        rearRackZ: -(halfCabL + 0.28 * S),
        openRad: openAmount * 1.18
    });

    const matBody = makeMat('mat_carriage_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.65 });
    const matRoof = makeMat('mat_carriage_roof', 'secondary_trim', { color: pal.roof, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_carriage_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_carriage_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matVelvet = makeMat('mat_carriage_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_carriage_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_carriage_iron', 'metal_hardware', { color: pal.iron, roughness: 0.46, metalness: 0.52, hdrMetalness: 0.82 });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIronTire = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.48, metalness: 0.52, hdrMetalness: 0.80, aoAxis: 'radial_x' });
    const matBrassWheel = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_carriage_glass', 'glass_clear', { color: '#A8DCFA', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.04,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailGlow = makeMat('mat_tail_glow', 'emissive_core', {
        color: '#FF3B30', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matCrestDecal = makeCanvasDecal('mat_royal_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.body, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, transparent: true });

    const matRearPlateDecal = makeCanvasDecal('mat_coach_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A1D15';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 64px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROYAL EXPRESS', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const lx = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_carriage_body) matByName.mat_carriage_body.color.set(p.body);
        if (matByName.mat_carriage_roof) matByName.mat_carriage_roof.color.set(p.roof);
        if (matByName.mat_carriage_wood) matByName.mat_carriage_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_carriage_leather) matByName.mat_carriage_leather.color.set(p.leather);
        if (matByName.mat_carriage_velvet) matByName.mat_carriage_velvet.color.set(p.velvet);
        if (matByName.mat_carriage_brass) matByName.mat_carriage_brass.color.set(p.brass);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_lantern_glow, lx, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // ---- 1. Undercarriage, Axles, C-Springs & Front Draft Shafts ----
    const frontBolster = makeMesh('front_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 1.65, 0.095 * S, 0.14 * S, 0.018 * S, 2, 2.4)), matIron);
    frontBolster.position.set(0, L.rFrontWheel + 0.08 * S, L.frontAxleZ);
    const rearBolster = makeMesh('rear_bolster', bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 1.65, 0.10 * S, 0.15 * S, 0.018 * S, 2, 2.4)), matIron);
    rearBolster.position.set(0, L.rRearWheel + 0.08 * S, L.rearAxleZ);
    chassisPivot.add(frontBolster, rearBolster);

    const fifthWheelGeo = new THREE.TorusGeometry(0.32 * S, 0.028 * S, 8, 20);
    fifthWheelGeo.rotateX(Math.PI * 0.5);
    const fifthWheel = makeMesh('front_turntable_ring', fifthWheelGeo, matIron);
    fifthWheel.position.set(0, L.rFrontWheel + 0.14 * S, L.frontAxleZ);
    chassisPivot.add(fifthWheel);
    fifthWheelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beamX = sgn * 0.36 * S;
        const reachGeo = makeTaperedTube([
            [beamX, L.rRearWheel + 0.08 * S, L.rearAxleZ],
            [beamX, L.cabinFloorY - 0.14 * S, -L.halfCabL * 0.5],
            [beamX, L.cabinFloorY - 0.14 * S, L.halfCabL * 0.5],
            [beamX, L.rFrontWheel + 0.12 * S, L.frontAxleZ]
        ], [0.042 * S, 0.045 * S, 0.045 * S, 0.042 * S], 18, 8, { profile: 'rect', aspect: 1.15 });
        chassisPivot.add(makeMesh(`undercarriage_reach_${tag}`, reachGeo, matIron));
        reachGeo.dispose();

        const springX = sgn * 0.58 * S;
        const rearSpringGeo = makeTaperedTube([
            [springX, L.rRearWheel + 0.06 * S, L.rearAxleZ - 0.02 * S],
            [springX, L.rRearWheel + 0.24 * S, L.rearAxleZ - 0.16 * S],
            [springX, L.cabinFloorY + 0.22 * S, L.rearAxleZ - 0.14 * S],
            [springX, L.cabinFloorY + 0.06 * S, -L.halfCabL + 0.08 * S]
        ], [0.032 * S, 0.030 * S, 0.026 * S, 0.026 * S], 16, 6, { profile: 'strap', aspect: 0.45 });
        const frontSpringGeo = makeTaperedTube([
            [springX, L.rFrontWheel + 0.06 * S, L.frontAxleZ + 0.02 * S],
            [springX, L.rFrontWheel + 0.26 * S, L.frontAxleZ + 0.14 * S],
            [springX, L.cabinFloorY + 0.20 * S, L.frontAxleZ + 0.04 * S],
            [springX, L.cabinFloorY + 0.04 * S, L.halfCabL - 0.04 * S]
        ], [0.032 * S, 0.030 * S, 0.026 * S, 0.026 * S], 16, 6, { profile: 'strap', aspect: 0.45 });
        chassisPivot.add(
            makeMesh(`rear_c_spring_${tag}`, rearSpringGeo, matIron),
            makeMesh(`front_c_spring_${tag}`, frontSpringGeo, matIron)
        );
        rearSpringGeo.dispose();
        frontSpringGeo.dispose();

        // Front draft shafts (horse hitch poles)
        const shaftGeo = makeTaperedTube([
            [sgn * 0.48 * S, L.rFrontWheel + 0.11 * S, L.frontAxleZ - 0.04 * S],
            [sgn * 0.44 * S, L.shaftY - 0.04 * S, L.shaftStartZ + 0.32 * S],
            [sgn * 0.42 * S, L.shaftY + 0.04 * S, L.shaftEndZ - 0.42 * S],
            [sgn * 0.40 * S, L.shaftY + 0.12 * S, L.shaftEndZ]
        ], [0.038 * S, 0.034 * S, 0.028 * S, 0.022 * S], 16, 8);
        chassisPivot.add(makeMesh(`draft_shaft_${tag}`, shaftGeo, matWood));
        shaftGeo.dispose();

        const shaftTipGeo = makeLatheProfile([
            [0, 0], [0.025 * S, 0], [0.026 * S, 0.08 * S], [0.016 * S, 0.12 * S], [0, 0.12 * S]
        ], 10);
        shaftTipGeo.rotateX(Math.PI * 0.5);
        const shaftTip = makeMesh(`shaft_brass_cap_${tag}`, shaftTipGeo, matBrass);
        shaftTip.position.set(sgn * 0.40 * S, L.shaftY + 0.12 * S, L.shaftEndZ - 0.02 * S);
        chassisPivot.add(shaftTip);
        shaftTipGeo.dispose();

        // Boarding step under each door
        const stepX = sgn * (L.cabinHalfW + 0.08 * S);
        const stepPlate = makeMesh(`boarding_step_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.032 * S, 0.34 * S, 0.008 * S, 2, 2.4)), matIron);
        stepPlate.position.set(stepX, L.cabinFloorY - 0.24 * S, 0);
        chassisPivot.add(stepPlate);
        makeStrutBetween(`step_bracket_f_${tag}`, [sgn * (L.cabinHalfW - 0.08 * S), L.cabinFloorY - 0.02 * S, 0.11 * S], [stepX - sgn * 0.04 * S, L.cabinFloorY - 0.24 * S, 0.11 * S], 0.018 * S, matIron, { parent: chassisPivot });
        makeStrutBetween(`step_bracket_r_${tag}`, [sgn * (L.cabinHalfW - 0.08 * S), L.cabinFloorY - 0.02 * S, -0.11 * S], [stepX - sgn * 0.04 * S, L.cabinFloorY - 0.24 * S, -0.11 * S], 0.018 * S, matIron, { parent: chassisPivot });
    }

    const whiffletree = makeMesh('whiffletree_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.068 * S, 0.085 * S, 0.016 * S, 2, 2.4)), matWood);
    whiffletree.position.set(0, L.shaftY - 0.02 * S, L.shaftStartZ + 0.26 * S);
    chassisPivot.add(whiffletree);

    // ---- 2. Coachman's Front Box Seat, Dashboard & Asymmetric Whip/Pouch ----
    const boxSupport = makeMesh('coachbox_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.46 * S, 0.56 * S, 0.032 * S, 2, 2.4)), matBody);
    boxSupport.position.set(0, L.cabinFloorY + 0.36 * S, L.coachBoxZ);
    const footboard = makeMesh('coachbox_footboard', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.055 * S, 0.46 * S, 0.014 * S, 2, 2.4)), matWood);
    footboard.position.set(0, L.cabinFloorY + 0.22 * S, L.coachBoxZ + 0.38 * S);
    const dashBoard = makeMesh('coachbox_dashboard', bakeConvexEdgeHighlight(makeRoundedBox(1.10 * S, 0.38 * S, 0.065 * S, 0.018 * S, 2, 2.4)), matLeather);
    dashBoard.position.set(0, L.cabinFloorY + 0.40 * S, L.coachBoxZ + 0.56 * S);
    dashBoard.rotation.x = 0.22;
    const dashTrim = makeMesh('coachbox_dash_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.036 * S, 0.042 * S, 0.012 * S, 2, 2.4)), matBrass);
    dashTrim.position.set(0, L.cabinFloorY + 0.58 * S, L.coachBoxZ + 0.60 * S);
    const coachCushion = makeMesh('coachman_cushion', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.14 * S, 0.48 * S, 0.045 * S, 2, 2.3)), matLeather);
    coachCushion.position.set(0, L.coachSeatY, L.coachBoxZ);
    const coachBackrest = makeMesh('coachman_backrest', bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, 0.28 * S, 0.11 * S, 0.034 * S, 2, 2.3)), matLeather);
    coachBackrest.position.set(0, L.coachSeatY + 0.18 * S, L.coachBoxZ - 0.21 * S);
    chassisPivot.add(boxSupport, footboard, dashBoard, dashTrim, coachCushion, coachBackrest);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armRail = makeMesh(`coachbox_armrail_${tag}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.44 * S, 0.012 * S, 2, 2.4), matBrass);
        armRail.position.set(sgn * 0.57 * S, L.coachSeatY + 0.18 * S, L.coachBoxZ);
        chassisPivot.add(armRail);
        makeStrutBetween(`coachbox_post_f_${tag}`, [sgn * 0.57 * S, L.coachSeatY - 0.02 * S, L.coachBoxZ + 0.18 * S], [sgn * 0.57 * S, L.coachSeatY + 0.18 * S, L.coachBoxZ + 0.18 * S], 0.016 * S, matBrass, { parent: chassisPivot });
        makeStrutBetween(`coachbox_post_r_${tag}`, [sgn * 0.57 * S, L.coachSeatY - 0.02 * S, L.coachBoxZ - 0.18 * S], [sgn * 0.57 * S, L.coachSeatY + 0.18 * S, L.coachBoxZ - 0.18 * S], 0.016 * S, matBrass, { parent: chassisPivot });
    }

    // Hero asymmetry: angled whip on right side (-X) & leather mail satchel on left side (+X)
    const whipSocketGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.16 * S], [0.022 * S, 0.16 * S], [0, 0.16 * S]], 10);
    const whipSocket = makeMesh('whip_holder_r', whipSocketGeo, matBrass);
    whipSocket.position.set(-0.54 * S, L.cabinFloorY + 0.34 * S, L.coachBoxZ + 0.48 * S);
    whipSocket.rotation.set(0.24, 0, 0.16);
    const whipGeo = makeTaperedTube([
        [-0.54 * S, L.cabinFloorY + 0.40 * S, L.coachBoxZ + 0.48 * S],
        [-0.62 * S, L.coachSeatY + 0.38 * S, L.coachBoxZ + 0.62 * S],
        [-0.68 * S, L.roofY + 0.08 * S, L.coachBoxZ + 0.78 * S],
        [-0.66 * S, L.roofY + 0.22 * S, L.coachBoxZ + 0.94 * S]
    ], [0.016 * S, 0.013 * S, 0.008 * S, 0.005 * S], 14, 6);
    const whipMesh = makeMesh('coachman_whip_r', whipGeo, matLeather);
    const mailSatchel = makeMesh('coachbox_satchel_l', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.28 * S, 0.32 * S, 0.028 * S, 2, 2.3)), matLeather);
    mailSatchel.position.set(0.61 * S, L.cabinFloorY + 0.38 * S, L.coachBoxZ - 0.02 * S);
    mailSatchel.rotation.z = -0.05;
    const satchelBuckle = makeMesh('coachbox_satchel_buckle_l', makeRoundedBox(0.024 * S, 0.048 * S, 0.052 * S, 0.006 * S, 1, 2.5), matBrass);
    satchelBuckle.position.set(0.668 * S, L.cabinFloorY + 0.36 * S, L.coachBoxZ - 0.02 * S);
    chassisPivot.add(whipSocket, whipMesh, mailSatchel, satchelBuckle);
    whipSocketGeo.dispose();
    whipGeo.dispose();

    // ---- 3. Hollow Passenger Cabin, Bulkheads, Quarter Panels, Interior Benches & Roof ----
    const cabinFloor = makeMesh('cabin_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, 0.09 * S, L.cabinLen, 0.022 * S, 2, 2.4)), matWood);
    cabinFloor.position.set(0, L.cabinFloorY, 0);
    chassisPivot.add(markNamedPart(cabinFloor));

    const wallH = L.roofY - L.cabinFloorY;
    const wallMidY = L.cabinFloorY + wallH * 0.5;
    const lowerWallH = L.beltlineY - L.cabinFloorY;
    const lowerMidY = L.cabinFloorY + lowerWallH * 0.5;
    const upperWallH = L.roofY - L.beltlineY;
    const upperMidY = L.beltlineY + upperWallH * 0.5;

    // Front & rear cabin bulkheads with recessed windows
    const frontBulkhead = makeMesh('cabin_front_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, wallH, L.wallThick, 0.022 * S, 2, 2.4)), matBody);
    frontBulkhead.position.set(0, wallMidY, L.halfCabL - L.wallThick * 0.5);
    const rearBulkhead = makeMesh('cabin_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, wallH, L.wallThick, 0.022 * S, 2, 2.4)), matBody);
    rearBulkhead.position.set(0, wallMidY, -L.halfCabL + L.wallThick * 0.5);
    chassisPivot.add(frontBulkhead, rearBulkhead);

    const frontWinFrame = makeMesh('cabin_front_win_frame', makeRecessedPanel(0.76 * S, 0.44 * S, 0.055 * S, 0.045 * S, 0.032 * S, 0.008 * S), matWood);
    frontWinFrame.position.set(0, upperMidY - 0.02 * S, L.halfCabL + 0.012 * S);
    const frontWinGlass = makeMesh('cabin_front_win_glass', makeRoundedBox(0.65 * S, 0.34 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlass, false);
    frontWinGlass.position.set(0, upperMidY - 0.02 * S, L.halfCabL + 0.022 * S);

    const rearWinFrame = makeMesh('cabin_rear_win_frame', makeRecessedPanel(0.72 * S, 0.42 * S, 0.055 * S, 0.045 * S, 0.032 * S, 0.008 * S), matWood);
    rearWinFrame.rotation.y = Math.PI;
    rearWinFrame.position.set(0, upperMidY - 0.02 * S, -L.halfCabL - 0.012 * S);
    const rearWinGlass = makeMesh('cabin_rear_win_glass', makeRoundedBox(0.61 * S, 0.32 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlass, false);
    rearWinGlass.position.set(0, upperMidY - 0.02 * S, -L.halfCabL - 0.022 * S);
    chassisPivot.add(frontWinFrame, frontWinGlass, rearWinFrame, rearWinGlass);

    mountSurfaceDecal('rear_coach_nameplate', rearBulkhead, matRearPlateDecal, [0.76 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.006 * S, offsetUV: [0, -0.26 * S]
    });

    // Side quarter panels (fore and aft of the open door aperture), pillars, sills & roof headers
    const foreQuarterLen = Math.max(0.28 * S, L.halfCabL - L.doorFrontZ);
    const aftQuarterLen = Math.max(0.28 * S, L.halfCabL + L.doorRearZ);
    const foreQuarterZ = L.doorFrontZ + foreQuarterLen * 0.5;
    const aftQuarterZ = L.doorRearZ - aftQuarterLen * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.cabinHalfW - L.wallThick * 0.5);

        const qFore = makeMesh(`cabin_quarter_fore_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, wallH, foreQuarterLen, 0.018 * S, 2, 2.4)), matBody);
        qFore.position.set(wallX, wallMidY, foreQuarterZ);
        const qAft = makeMesh(`cabin_quarter_aft_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, wallH, aftQuarterLen, 0.018 * S, 2, 2.4)), matBody);
        qAft.position.set(wallX, wallMidY, aftQuarterZ);

        // Raised brass beltline trim on quarter panels
        const trimFore = makeMesh(`cabin_trim_fore_${tag}`, makeRoundedBox(0.024 * S, 0.044 * S, foreQuarterLen * 0.92, 0.006 * S, 1, 2.5), matBrass);
        trimFore.position.set(sgn * (L.cabinHalfW + 0.006 * S), L.beltlineY, foreQuarterZ);
        const trimAft = makeMesh(`cabin_trim_aft_${tag}`, makeRoundedBox(0.024 * S, 0.044 * S, aftQuarterLen * 0.92, 0.006 * S, 1, 2.5), matBrass);
        trimAft.position.set(sgn * (L.cabinHalfW + 0.006 * S), L.beltlineY, aftQuarterZ);

        // Doorway header & sill
        const header = makeMesh(`cabin_door_header_${tag}`, makeRoundedBox(L.wallThick * 1.05, 0.11 * S, L.doorW + 0.06 * S, 0.014 * S, 2, 2.4), matWood);
        header.position.set(wallX, L.roofY - 0.055 * S, 0);
        const sill = makeMesh(`cabin_door_sill_${tag}`, makeRoundedBox(L.wallThick * 1.15, 0.055 * S, L.doorW + 0.04 * S, 0.012 * S, 2, 2.4), matBrass);
        sill.position.set(wallX, L.cabinFloorY + 0.03 * S, 0);

        // Side quarter oval/recessed windows
        if (aftQuarterLen >= 0.42 * S) {
            const sideWin = makeMesh(`cabin_quarter_win_${tag}`, makeRecessedPanel(0.048 * S, 0.36 * S, aftQuarterLen * 0.62, 0.034 * S, 0.026 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
            sideWin.position.set(sgn * (L.cabinHalfW + 0.006 * S), upperMidY - 0.02 * S, aftQuarterZ);
            const sideGlass = makeMesh(`cabin_quarter_glass_${tag}`, makeRoundedBox(0.014 * S, 0.27 * S, aftQuarterLen * 0.48, 0.004 * S, 1, 2.5), matGlass, false);
            sideGlass.position.set(sgn * (L.cabinHalfW + 0.014 * S), upperMidY - 0.02 * S, aftQuarterZ);
            chassisPivot.add(sideWin, sideGlass);
        }

        // Corner brass-trimmed pillars
        for (const [pTag, pZ] of [['fl', L.halfCabL - 0.03 * S], ['rl', -L.halfCabL + 0.03 * S]]) {
            const pillar = makeMesh(`cabin_pillar_${pTag}_${tag}`, makeRoundedBox(0.095 * S, wallH + 0.02 * S, 0.095 * S, 0.022 * S, 2, 2.4), matWood);
            pillar.position.set(sgn * (L.cabinHalfW - 0.02 * S), wallMidY, pZ);
            chassisPivot.add(pillar);
        }

        chassisPivot.add(qFore, qAft, trimFore, trimAft, header, sill);
    }

    // Interior plush facing benches + ceiling lamp
    const benchW = L.cabinW - L.wallThick * 2.4;
    const benchRear = makeMesh('interior_bench_rear', bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.16 * S, 0.42 * S, 0.042 * S, 2, 2.3)), matVelvet);
    benchRear.position.set(0, L.cabinFloorY + 0.30 * S, -L.halfCabL + 0.28 * S);
    const backRear = makeMesh('interior_back_rear', bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.48 * S, 0.11 * S, 0.036 * S, 2, 2.3)), matVelvet);
    backRear.position.set(0, L.cabinFloorY + 0.58 * S, -L.halfCabL + 0.13 * S);
    const benchFront = makeMesh('interior_bench_front', bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.16 * S, 0.42 * S, 0.042 * S, 2, 2.3)), matVelvet);
    benchFront.position.set(0, L.cabinFloorY + 0.30 * S, L.halfCabL - 0.28 * S);
    const backFront = makeMesh('interior_back_front', bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.48 * S, 0.11 * S, 0.036 * S, 2, 2.3)), matVelvet);
    backFront.position.set(0, L.cabinFloorY + 0.58 * S, L.halfCabL - 0.13 * S);
    const domeLampGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.08 * S, 0.04 * S], [0.04 * S, 0.07 * S], [0, 0.08 * S]], 12);
    domeLampGeo.rotateX(Math.PI);
    const domeLamp = makeMesh('interior_dome_lamp', domeLampGeo, matLanternGlow, false);
    domeLamp.position.set(0, L.roofY - 0.02 * S, 0);
    chassisPivot.add(benchRear, backRear, benchFront, backFront, domeLamp);
    domeLampGeo.dispose();

    // Vaulted carriage roof & cornice trim
    const roofGeo = makeVaultedChestBox(L.cabinW + 0.10 * S, L.cabinW - 0.06 * S, 0.14 * S, L.cabinLen + 0.12 * S, L.cabinLen - 0.06 * S, 0.16 * S);
    const cabinRoof = makeMesh('cabin_vaulted_roof', roofGeo, matRoof);
    cabinRoof.position.set(0, L.roofY + 0.06 * S, 0);
    const roofCornice = makeMesh('cabin_roof_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.14 * S, 0.055 * S, L.cabinLen + 0.16 * S, 0.014 * S, 2, 2.4)), matBrass);
    roofCornice.position.set(0, L.roofY + 0.01 * S, 0);
    chassisPivot.add(markNamedPart(cabinRoof), roofCornice);
    roofGeo.dispose();

    // ---- 4. Articulated Left & Right Carriage Doors (Zeroed Pivots + Heraldic Crests) ----
    const doorLowerH = L.beltlineY - L.doorBotY;
    const doorUpperH = (L.roofY - 0.11 * S) - L.beltlineY;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.cabinHalfW - 0.02 * S), L.doorBotY, L.doorFrontZ], {
            role: 'vehicle_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: side === 'l' ? [-72, 0] : [0, 72] }
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, side === 'l' ? -L.openRad : L.openRad, 0] });

        const doorLower = makeMesh(`door_lower_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, doorLowerH, L.doorW - 0.02 * S, 0.014 * S, 2, 2.4)), matBody);
        doorLower.position.set(0, doorLowerH * 0.5, -L.doorW * 0.5);

        const doorMolding = makeMesh(`door_molding_${side}`, makeRoundedBox(0.020 * S, 0.042 * S, L.doorW - 0.05 * S, 0.006 * S, 1, 2.5), matBrass);
        doorMolding.position.set(sgn * 0.032 * S, doorLowerH - 0.02 * S, -L.doorW * 0.5);

        // Open upper door window sash frame (4 perimeter rails + clear glass)
        const sashThick = 0.048 * S;
        const sashBar = 0.055 * S;
        const winMidY = doorLowerH + doorUpperH * 0.5;
        const sashTop = makeMesh(`door_sash_top_${side}`, makeRoundedBox(sashThick, sashBar, L.doorW - 0.02 * S, 0.008 * S, 1, 2.5), matWood);
        sashTop.position.set(0, doorLowerH + doorUpperH - sashBar * 0.5, -L.doorW * 0.5);
        const sashFore = makeMesh(`door_sash_fore_${side}`, makeRoundedBox(sashThick, doorUpperH, sashBar, 0.008 * S, 1, 2.5), matWood);
        sashFore.position.set(0, winMidY, -sashBar * 0.5 - 0.01 * S);
        const sashAft = makeMesh(`door_sash_aft_${side}`, makeRoundedBox(sashThick, doorUpperH, sashBar, 0.008 * S, 1, 2.5), matWood);
        sashAft.position.set(0, winMidY, -L.doorW + sashBar * 0.5 + 0.01 * S);
        const doorGlass = makeMesh(`door_glass_${side}`, makeRoundedBox(0.014 * S, doorUpperH - sashBar * 1.4, L.doorW - sashBar * 2.2, 0.003 * S, 1, 2.5), matGlass, false);
        doorGlass.position.set(0, winMidY, -L.doorW * 0.5);

        const handleBase = makeMesh(`door_handle_base_${side}`, makeRoundedBox(0.032 * S, 0.065 * S, 0.042 * S, 0.008 * S, 1, 2.5), matBrass);
        handleBase.position.set(sgn * 0.038 * S, doorLowerH - 0.09 * S, -L.doorW + 0.11 * S);
        const handleLever = makeMesh(`door_handle_lever_${side}`, makeRoundedBox(0.024 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.5), matBrass);
        handleLever.position.set(sgn * 0.056 * S, doorLowerH - 0.09 * S, -L.doorW + 0.15 * S);

        doorHost.add(doorLower, doorMolding, sashTop, sashFore, sashAft, doorGlass, handleBase, handleLever);

        mountSurfaceDecal(`door_crest_${side}`, doorLower, matCrestDecal, [0.36 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, -0.02 * S], parent: doorHost
        });
    }

    // ---- 5. Brass Coach Lanterns (Front Pair + Rear Tail Lamp) ----
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.065 * S, 0.06 * S], [0.022 * S, 0.10 * S], [0.026 * S, 0.13 * S], [0, 0.15 * S]], 10);
    const lanternFinialBotGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.02 * S], [0.055 * S, 0.09 * S], [0.08 * S, 0.11 * S], [0, 0.11 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (L.cabinHalfW + 0.14 * S);
        const ly = L.beltlineY + 0.28 * S;
        const lz = L.halfCabL + 0.08 * S;

        makeStrutBetween(`lantern_bracket_${tag}`, [sgn * (L.cabinHalfW - 0.01 * S), ly - 0.12 * S, L.halfCabL - 0.04 * S], [lx, ly - 0.10 * S, lz], 0.016 * S, matIron, { parent: chassisPivot });
        const lBot = makeMesh(`lantern_base_${tag}`, lanternFinialBotGeo, matBrass);
        lBot.position.set(lx, ly - 0.19 * S, lz);
        const lGlass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.13 * S, 0.17 * S, 0.13 * S, 0.016 * S, 2, 2.4), matGlass, false);
        lGlass.position.set(lx, ly, lz);
        const lCore = makeMesh(`lantern_glow_${tag}`, makeRoundedBox(0.065 * S, 0.10 * S, 0.065 * S, 0.022 * S, 2, 2.2), matLanternGlow, false);
        lCore.position.set(lx, ly - 0.01 * S, lz);
        const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
        lCap.position.set(lx, ly + 0.082 * S, lz);
        chassisPivot.add(lBot, lGlass, lCore, lCap);
    }
    lanternCapGeo.dispose();
    lanternFinialBotGeo.dispose();

    // ---- 6. Rear Luggage Boot Rack, Strapped Travel Chest & Tail Lantern ----
    const rearRackFrame = makeMesh('rear_boot_rack', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.055 * S, 0.44 * S, 0.014 * S, 2, 2.4)), matIron);
    rearRackFrame.position.set(0, L.cabinFloorY + 0.14 * S, L.rearRackZ);
    const rearChest = makeMesh('rear_travel_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.42 * S, 0.36 * S, 0.032 * S, 2, 2.3)), matLeather);
    rearChest.position.set(0, L.cabinFloorY + 0.37 * S, L.rearRackZ);
    const tailHousing = makeMesh('rear_tail_lamp_housing', makeRoundedBox(0.12 * S, 0.14 * S, 0.10 * S, 0.018 * S, 2, 2.4), matBrass);
    tailHousing.position.set(0, L.cabinFloorY + 0.12 * S, L.rearRackZ - 0.24 * S);
    const tailLens = makeMesh('rear_tail_lamp_lens', makeRoundedBox(0.075 * S, 0.085 * S, 0.026 * S, 0.014 * S, 1, 2.5), matTailGlow, false);
    tailLens.position.set(0, L.cabinFloorY + 0.12 * S, L.rearRackZ - 0.29 * S);
    chassisPivot.add(rearRackFrame, rearChest, tailHousing, tailLens);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strap = makeMesh(`rear_chest_strap_${tag}`, makeRoundedBox(0.052 * S, 0.44 * S, 0.38 * S, 0.008 * S, 1, 2.5), matBrass);
        strap.position.set(sgn * 0.26 * S, L.cabinFloorY + 0.37 * S, L.rearRackZ);
        chassisPivot.add(strap);
    }

    // ---- 7. Optional Roof Luggage Gallery, Steamer Trunk & Rolled Blanket ----
    if (hasRoofLuggage) {
        const railY = L.roofY + 0.34 * S;
        const railHalfW = L.cabinHalfW - 0.12 * S;
        const railHalfL = L.halfCabL - 0.18 * S;
        for (const [sx, sz, pTag] of [[1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'rl'], [-1, -1, 'rr']]) {
            makeStrutBetween(`roof_rail_post_${pTag}`, [sx * railHalfW, L.roofY + 0.18 * S, sz * railHalfL], [sx * railHalfW, railY, sz * railHalfL], 0.016 * S, matBrass, { parent: chassisPivot });
        }
        makeStrutBetween('roof_rail_front', [-railHalfW, railY, railHalfL], [railHalfW, railY, railHalfL], 0.016 * S, matBrass, { parent: chassisPivot });
        makeStrutBetween('roof_rail_rear', [-railHalfW, railY, -railHalfL], [railHalfW, railY, -railHalfL], 0.016 * S, matBrass, { parent: chassisPivot });
        makeStrutBetween('roof_rail_left', [railHalfW, railY, -railHalfL], [railHalfW, railY, railHalfL], 0.016 * S, matBrass, { parent: chassisPivot });
        makeStrutBetween('roof_rail_right', [-railHalfW, railY, -railHalfL], [-railHalfW, railY, railHalfL], 0.016 * S, matBrass, { parent: chassisPivot });

        const roofTrunk = makeMesh('roof_steamer_trunk', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.34 * S, 0.56 * S, 0.032 * S, 2, 2.3)), matLeather);
        roofTrunk.position.set(-0.08 * S, L.roofY + 0.38 * S, -0.14 * S);
        roofTrunk.rotation.y = 0.06;
        const trunkClasp = makeMesh('roof_trunk_clasp', makeRoundedBox(0.09 * S, 0.08 * S, 0.028 * S, 0.008 * S, 1, 2.5), matBrass);
        trunkClasp.position.set(-0.06 * S, L.roofY + 0.39 * S, 0.14 * S);
        const blanketGeo = makeLatheProfile([[0, -0.34 * S], [0.10 * S, -0.34 * S], [0.115 * S, 0], [0.10 * S, 0.34 * S], [0, 0.34 * S]], 12);
        blanketGeo.rotateZ(Math.PI * 0.5);
        const blanket = makeMesh('roof_rolled_blanket', blanketGeo, matVelvet);
        blanket.position.set(0.08 * S, L.roofY + 0.31 * S, 0.32 * S);
        blanket.rotation.y = -0.12;
        chassisPivot.add(roofTrunk, trunkClasp, blanket);
        blanketGeo.dispose();
    }

    // ---- 8. Four Articulated Spoked Carriage Wheels (Front Steer + Rear Roll) ----
    const buildSpokedWheel = (wheelName, parentNode, rWheel, spokeCount) => {
        const grp = makeGroup(`${wheelName}_grp`);
        const rHub = 0.105 * S;
        const hubGeo = makeLatheProfile([
            [0, -0.11 * S], [rHub * 0.72, -0.11 * S], [rHub, -0.04 * S],
            [rHub, 0.04 * S], [rHub * 0.78, 0.11 * S], [0, 0.11 * S]
        ], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_hub`, hubGeo, matWheelWood));
        hubGeo.dispose();

        const capGeo = makeLatheProfile([[0, -0.125 * S], [rHub * 0.52, -0.125 * S], [rHub * 0.52, 0.125 * S], [0, 0.125 * S]], 10);
        capGeo.rotateZ(Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_hubcap`, capGeo, matBrassWheel));
        capGeo.dispose();

        const rFelloe = rWheel - 0.048 * S;
        const felloeGeo = new THREE.TorusGeometry(rFelloe, 0.036 * S, 8, 24);
        felloeGeo.rotateY(Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_felloe`, felloeGeo, matWheelWood));
        felloeGeo.dispose();

        const tireGeo = new THREE.TorusGeometry(rWheel - 0.016 * S, 0.018 * S, 8, 24);
        tireGeo.rotateY(Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_iron_tire`, tireGeo, matIronTire));
        tireGeo.dispose();

        const spokeLen = rFelloe - rHub * 0.65;
        const spokeGeo = makeRoundedBox(0.028 * S, spokeLen, 0.032 * S, 0.007 * S, 1, 2.4);
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sp = makeMesh(`${wheelName}_spoke_${i}`, spokeGeo, matWheelWood);
            const midR = rHub * 0.65 + spokeLen * 0.5;
            sp.position.set(0, Math.cos(ang) * midR, Math.sin(ang) * midR);
            sp.rotation.x = ang;
            grp.add(sp);
        }
        spokeGeo.dispose();
        parentNode.add(grp);
    };

    for (const [axleTag, zPos, rW, canSteer, spokes] of [
        ['f', L.frontAxleZ, L.rFrontWheel, true, 10],
        ['r', L.rearAxleZ, L.rRearWheel, false, 12]
    ]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, rW, zPos], [L.trackHalfW, rW, zPos], 0.034 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, rW, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-26, 26] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, rW, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildSpokedWheel(`wheel_${axleTag}${side}`, wPivot, rW, spokes);
        }
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.coachSeatY + 0.07 * S, L.coachBoxZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.cabinFloorY + 0.38 * S, -L.halfCabL + 0.30 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [0, L.cabinFloorY + 0.38 * S, L.halfCabL - 0.30 * S], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('reins_anchor', chassisPivot, [0, L.shaftY + 0.04 * S, L.shaftStartZ + 0.30 * S], [0, 0, 0], { accepts: ['reins_anchor'] });

    addAutoCollider(chassisPivot, { name: 'col_carriage_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_draft_shafts', type: 'box', parentNode: chassisPivot,
        center: [0, L.shaftY + 0.04 * S, (L.shaftStartZ + L.shaftEndZ) * 0.5],
        halfExtents: [L.shaftSpanHalfW, 0.14 * S, (L.shaftEndZ - L.shaftStartZ) * 0.48],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}