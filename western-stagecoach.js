// Asset: western_stagecoach | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Concord overland stagecoach with spoked wheels, thoroughbrace suspension, hollow cabin, articulated doors, driver box & roof luggage.

export const meta = {
    id: 'western_stagecoach',
    name: 'Western Concord Stagecoach',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'luggage_carrier'],
    sceneTags: ['vehicle', 'stagecoach', 'wild_west', 'carriage', 'stylized_hero'],
    region: ['wild_west'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'overland_crimson', options: ['overland_crimson', 'prairie_timber', 'gold_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.85, max: 2.35, step: 0.1 },
        hasRoofLuggage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Overland Express', values: { colorway: 'overland_crimson', accentColor: '', cabinLength: 2.05, hasRoofLuggage: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Prairie Coach', values: { colorway: 'prairie_timber', accentColor: '', cabinLength: 1.85, hasRoofLuggage: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Gold Mail Open', values: { colorway: 'gold_express', accentColor: '', cabinLength: 2.35, hasRoofLuggage: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Lantern Run', values: { colorway: 'overland_crimson', accentColor: '#FF9E2C', cabinLength: 2.15, hasRoofLuggage: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unladen Station Stop', values: { colorway: 'prairie_timber', accentColor: '#FFB703', cabinLength: 2.15, hasRoofLuggage: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['western_draft_horse', 'western_saloon_depot', 'western_strongbox_crate', 'western_dirt_trail_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['overland_crimson', 'prairie_timber', 'gold_express'], 'overland_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinLength = clamp(options.cabinLength, 1.85, 2.35, 2.05);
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
        overland_crimson: { body: '#A82E33', wood: '#8B5A2B', wheelWood: '#C98A36', leather: '#4B2E1B', brass: '#D4A24C', canvas: '#DFD2B8', lantern: '#FF9E2C' },
        prairie_timber: { body: '#7C4D2B', wood: '#5E391E', wheelWood: '#A86E34', leather: '#3F281A', brass: '#C79B4B', canvas: '#D8CBB0', lantern: '#FFB703' },
        gold_express: { body: '#2D5A47', wood: '#7D4E26', wheelWood: '#D4A24C', leather: '#4A2B18', brass: '#E2B659', canvas: '#E8DEC6', lantern: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.overland_crimson;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const cLen = cabinLength * S;
    const L = strictLayout({
        S,
        cabinLen: cLen,
        cabinHalfL: cLen * 0.5,
        cabinW: 1.44 * S,
        cabinHalfW: 0.72 * S,
        cabinFloorY: 0.84 * S,
        beltlineY: 1.48 * S,
        roofY: 2.18 * S,
        rWheelFront: 0.54 * S,
        rWheelRear: 0.66 * S,
        tireW: 0.095 * S,
        trackHalfW: 0.90 * S,
        frontAxleZ: cLen * 0.5 + 0.44 * S,
        rearAxleZ: -(cLen * 0.5 + 0.42 * S),
        doorFrontZ: 0.34 * S,
        doorRearZ: -0.34 * S,
        doorW: 0.68 * S,
        doorBotY: 0.90 * S,
        wallThick: 0.055 * S,
        driverSeatY: 1.72 * S,
        driverSeatZ: cLen * 0.5 + 0.24 * S
    });

    const matBody = makeMat('mat_coach_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.52, weathering: 'subtle' });
    const matWood = makeMat('mat_coach_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wheelWood, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoAxis: 'radial_x' });
    const matLeather = makeMat('mat_coach_leather', 'cloth_accent', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matCushion = makeMat('mat_seat_cushion', 'cloth_accent', { color: '#7D282A', roughness: 0.64, metalness: 0.03, microKind: 'leather' });
    const matCanvas = makeMat('mat_luggage_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_coach_iron', 'secondary_trim', { color: '#343A42', roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal' });
    const matIronTire = makeMat('mat_wheel_iron', 'secondary_trim', { color: '#2F353D', roughness: 0.46, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal', aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_coach_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_coach_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false });
    const matLantern = makeMat('mat_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const doorLiveryMat = makeCanvasDecal('mat_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C168';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 4;
        ctx.strokeRect(40, 40, w - 80, h - 80);
        for (const [cx, cy] of [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]]) {
            ctx.fillStyle = '#E8C168';
            ctx.beginPath();
            ctx.arc(cx, cy, 12, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF2C8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('OVERLAND', w * 0.5, h * 0.34, w - 120);
        ctx.font = 'bold 38px Georgia, serif';
        ctx.fillStyle = '#E8C168';
        ctx.fillText('MAIL & EXPRESS', w * 0.5, h * 0.54, w - 130);
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.67);
        ctx.lineTo(w * 0.78, h * 0.67);
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#E8C168';
        ctx.stroke();
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillStyle = '#FFF2C8';
        ctx.fillText('NO. 4', w * 0.5, h * 0.79, w - 180);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.25 });

    const frontBannerMat = makeCanvasDecal('mat_front_banner', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C168';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#FFF2C8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 56px Georgia, serif';
        ctx.fillText('U.S. MAIL · CONCORD', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 128, roughness: 0.44, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.overland_crimson;
        const lx = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_coach_body) matByName.mat_coach_body.color.set(p.body);
        if (matByName.mat_coach_wood) matByName.mat_coach_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wheelWood);
        if (matByName.mat_coach_leather) matByName.mat_coach_leather.color.set(p.leather);
        if (matByName.mat_coach_brass) matByName.mat_coach_brass.color.set(p.brass);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_luggage_canvas) matByName.mat_luggage_canvas.color.set(p.canvas);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_lantern_glow, lx, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, lx, 1.85);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-6, 6] }
    }));

    // ---- 2. Undercarriage: Axles, Reach Beams, C-Springs, Thoroughbraces & Draft Tongue ----
    const frontAxleBeam = markNamedPart(makeMesh('front_axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.02, 0.085 * S, 0.09 * S, 0.014 * S, 2, 2.4)), matWood));
    frontAxleBeam.position.set(0, L.rWheelFront, L.frontAxleZ);
    const rearAxleBeam = markNamedPart(makeMesh('rear_axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.02, 0.095 * S, 0.10 * S, 0.015 * S, 2, 2.4)), matWood));
    rearAxleBeam.position.set(0, L.rWheelRear, L.rearAxleZ);
    chassisPivot.add(frontAxleBeam, rearAxleBeam);

    // Fifth-wheel kingpin bolster on front axle
    const bolsterRingGeo = new THREE.TorusGeometry(0.24 * S, 0.022 * S, 6, lodSeg(16, 10));
    bolsterRingGeo.rotateX(Math.PI * 0.5);
    const bolsterRing = makeMesh('front_bolster_ring', bolsterRingGeo, matIron);
    bolsterRing.position.set(0, L.rWheelFront + 0.06 * S, L.frontAxleZ);
    bolsterRingGeo.dispose();
    const frontBolster = makeMesh('front_bolster_block', makeRoundedBox(1.16 * S, 0.08 * S, 0.14 * S, 0.014 * S, 2, 2.4), matWood);
    frontBolster.position.set(0, L.rWheelFront + 0.105 * S, L.frontAxleZ);
    const rearBolster = makeMesh('rear_bolster_block', makeRoundedBox(1.24 * S, 0.09 * S, 0.15 * S, 0.014 * S, 2, 2.4), matWood);
    rearBolster.position.set(0, L.rWheelRear + 0.09 * S, L.rearAxleZ);
    chassisPivot.add(bolsterRing, frontBolster, rearBolster);

    // Longitudinal reach perch poles + diagonal sway braces
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`reach_pole_${tag}`, [sgn * 0.24 * S, L.rWheelFront + 0.09 * S, L.frontAxleZ], [sgn * 0.28 * S, L.rWheelRear + 0.08 * S, L.rearAxleZ], 0.036 * S, matWood, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`axle_brace_${tag}`, [sgn * 0.54 * S, L.rWheelRear + 0.06 * S, L.rearAxleZ], [sgn * 0.26 * S, (L.rWheelFront + L.rWheelRear) * 0.5 + 0.08 * S, -0.15 * S], 0.024 * S, matIron, { embed: 0.025 * S, radialSeg: 6, parent: chassisPivot });

        // Curved iron C-springs at front and rear corners
        const fx = sgn * 0.52 * S;
        const cFrontGeo = makeTaperedTube([
            [fx, L.rWheelFront + 0.10 * S, L.frontAxleZ],
            [fx, L.rWheelFront + 0.30 * S, L.frontAxleZ + 0.14 * S],
            [fx, L.rWheelFront + 0.54 * S, L.frontAxleZ + 0.04 * S],
            [fx, L.rWheelFront + 0.50 * S, L.frontAxleZ - 0.12 * S]
        ], [0.030 * S, 0.026 * S, 0.024 * S, 0.026 * S], lodSeg(12, 8), 6, { profile: 'rect', aspect: 1.6 });
        chassisPivot.add(makeMesh(`cspring_f${tag}`, cFrontGeo, matIron));
        cFrontGeo.dispose();

        const rx = sgn * 0.56 * S;
        const cRearGeo = makeTaperedTube([
            [rx, L.rWheelRear + 0.09 * S, L.rearAxleZ],
            [rx, L.rWheelRear + 0.26 * S, L.rearAxleZ - 0.15 * S],
            [rx, L.rWheelRear + 0.48 * S, L.rearAxleZ - 0.06 * S],
            [rx, L.rWheelRear + 0.44 * S, L.rearAxleZ + 0.12 * S]
        ], [0.032 * S, 0.028 * S, 0.024 * S, 0.026 * S], lodSeg(12, 8), 6, { profile: 'rect', aspect: 1.6 });
        chassisPivot.add(makeMesh(`cspring_r${tag}`, cRearGeo, matIron));
        cRearGeo.dispose();

        // Multi-ply leather thoroughbrace suspension straps cradling the cabin
        const tbGeo = makeTaperedTube([
            [fx, L.rWheelFront + 0.50 * S, L.frontAxleZ - 0.11 * S],
            [sgn * 0.54 * S, L.cabinFloorY - 0.02 * S, L.cabinHalfL * 0.55],
            [sgn * 0.55 * S, L.cabinFloorY - 0.04 * S, 0],
            [sgn * 0.55 * S, L.cabinFloorY - 0.02 * S, -L.cabinHalfL * 0.55],
            [rx, L.rWheelRear + 0.44 * S, L.rearAxleZ + 0.11 * S]
        ], [0.038 * S, 0.044 * S, 0.046 * S, 0.044 * S, 0.038 * S], lodSeg(16, 10), 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`thoroughbrace_${tag}`, tbGeo, matLeather));
        tbGeo.dispose();
    }

    // Front draft tongue, doubletree & twin singletrees
    const tongueTipZ = L.frontAxleZ + 1.18 * S;
    makeStrutBetween('draft_tongue', [0, L.rWheelFront + 0.03 * S, L.frontAxleZ - 0.05 * S], [0, L.rWheelFront + 0.14 * S, tongueTipZ], [0.042 * S, 0.028 * S], matWood, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot });
    const doubleTree = makeMesh('draft_doubletree', makeRoundedBox(1.12 * S, 0.055 * S, 0.075 * S, 0.012 * S, 2, 2.4), matWood);
    doubleTree.position.set(0, L.rWheelFront + 0.07 * S, L.frontAxleZ + 0.24 * S);
    chassisPivot.add(doubleTree);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const singleTree = makeMesh(`singletree_${tag}`, makeRoundedBox(0.46 * S, 0.042 * S, 0.052 * S, 0.010 * S, 2, 2.4), matWood);
        singleTree.position.set(sgn * 0.42 * S, L.rWheelFront + 0.08 * S, L.frontAxleZ + 0.34 * S);
        chassisPivot.add(singleTree);
        makeStrutBetween(`hitch_link_${tag}`, [sgn * 0.42 * S, L.rWheelFront + 0.07 * S, L.frontAxleZ + 0.24 * S], [sgn * 0.42 * S, L.rWheelFront + 0.08 * S, L.frontAxleZ + 0.34 * S], 0.014 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot });
    }
    const hitchRingGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 12);
    const hitchRing = makeMesh('tongue_hitch_ring', hitchRingGeo, matIron);
    hitchRing.position.set(0, L.rWheelFront + 0.14 * S, tongueTipZ + 0.02 * S);
    chassisPivot.add(hitchRing);
    hitchRingGeo.dispose();

    // ---- 3. Sculpted Hollow Concord Cabin Shell (Boat Rocker + Glazed Windows + Interior) ----
    const cabinFloor = markNamedPart(makeMesh('cabin_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.94, 0.10 * S, L.cabinLen * 0.96, 0.022 * S, 2, 2.4)), matWood));
    cabinFloor.position.set(0, L.cabinFloorY, 0);
    chassisPivot.add(cabinFloor);

    // Curved lower rocker sills along left & right under-body
    const rockerPts = [
        [-L.cabinHalfL * 0.96, 0.08 * S],
        [-L.cabinHalfL * 0.56, -0.05 * S],
        [L.cabinHalfL * 0.56, -0.05 * S],
        [L.cabinHalfL * 0.96, 0.08 * S],
        [L.cabinHalfL * 0.96, 0.16 * S],
        [-L.cabinHalfL * 0.96, 0.16 * S]
    ];
    const rockerGeo = makeBeveledExtrude(rockerPts, 0.065 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.03 * S });
    for (const sgn of [-1, 1]) {
        const rocker = makeMesh(`cabin_rocker_${sgn > 0 ? 'l' : 'r'}`, rockerGeo, matBody);
        rocker.position.set(sgn * (L.cabinHalfW - 0.04 * S), L.cabinFloorY - 0.02 * S, 0);
        chassisPivot.add(rocker);
    }
    rockerGeo.dispose();

    // Front & rear full-height bulkheads
    const wallH = L.roofY - L.cabinFloorY;
    const frontWall = markNamedPart(makeMesh('cabin_front_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.04 * S, wallH, L.wallThick * 1.15, 0.016 * S, 2, 2.4)), matBody));
    frontWall.position.set(0, L.cabinFloorY + wallH * 0.5, L.cabinHalfL - L.wallThick * 0.5);
    const rearWall = markNamedPart(makeMesh('cabin_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.04 * S, wallH, L.wallThick * 1.15, 0.016 * S, 2, 2.4)), matBody));
    rearWall.position.set(0, L.cabinFloorY + wallH * 0.5, -L.cabinHalfL + L.wallThick * 0.5);
    chassisPivot.add(frontWall, rearWall);

    // Rear small oval/beveled back window trim on upper rear bulkhead
    const rearWinFrame = makeMesh('rear_window_frame', makeRoundedBox(0.56 * S, 0.34 * S, 0.04 * S, 0.014 * S, 2, 2.4), matWood);
    rearWinFrame.position.set(0, L.beltlineY + 0.34 * S, -L.cabinHalfL - 0.008 * S);
    const rearWinGlass = makeMesh('rear_window_glass', makeRoundedBox(0.46 * S, 0.24 * S, 0.018 * S, 0.006 * S, 1, 2.4), matGlass, false);
    rearWinGlass.position.set(0, L.beltlineY + 0.34 * S, -L.cabinHalfL - 0.022 * S);
    chassisPivot.add(rearWinFrame, rearWinGlass);

    // Side quarter-walls (fore & aft of door aperture) + framed side windows + header/sill + iron stirrup steps
    const qLen = L.cabinHalfL - L.doorFrontZ;
    const lowerWallH = L.beltlineY - L.cabinFloorY;
    const winH = L.roofY - L.beltlineY - 0.09 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wallX = sgn * (L.cabinHalfW - L.wallThick * 0.5);

        // Doorway top header & bottom threshold
        const header = makeMesh(`door_header_${side}`, makeRoundedBox(L.wallThick * 1.1, 0.09 * S, L.doorW + 0.08 * S, 0.012 * S, 2, 2.4), matWood);
        header.position.set(wallX, L.roofY - 0.045 * S, 0);
        const sill = makeMesh(`door_sill_${side}`, makeRoundedBox(L.wallThick * 1.15, 0.065 * S, L.doorW + 0.06 * S, 0.010 * S, 2, 2.4), matWood);
        sill.position.set(wallX, L.cabinFloorY + 0.032 * S, 0);
        chassisPivot.add(header, sill);

        // Iron hanging foot stirrup below each door
        const stepX = sgn * (L.cabinHalfW + 0.10 * S);
        const stepY = L.cabinFloorY - 0.28 * S;
        const stepPlate = makeMesh(`door_step_${side}`, makeRoundedBox(0.18 * S, 0.026 * S, 0.28 * S, 0.006 * S, 2, 2.4), matIron);
        stepPlate.position.set(stepX, stepY, 0);
        chassisPivot.add(stepPlate);
        for (const dz of [-0.10 * S, 0.10 * S]) {
            makeStrutBetween(`step_arm_${side}_${dz > 0 ? 'f' : 'r'}`, [sgn * (L.cabinHalfW - 0.06 * S), L.cabinFloorY - 0.02 * S, dz], [stepX, stepY + 0.01 * S, dz], 0.014 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
        }

        // Fore and aft quarter panels with real open window apertures + glass + rolled leather valance
        for (const [qTag, zStart, zEnd] of [['f', L.doorFrontZ, L.cabinHalfL], ['r', -L.cabinHalfL, L.doorRearZ]]) {
            const zMid = (zStart + zEnd) * 0.5;
            const segLen = Math.abs(zEnd - zStart);
            const lowerQ = makeMesh(`side_lower_${qTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, lowerWallH, segLen, 0.014 * S, 2, 2.4)), matBody);
            lowerQ.position.set(wallX, L.cabinFloorY + lowerWallH * 0.5, zMid);

            // Corner & door-jamb vertical pillars framing the window
            const pOuter = makeMesh(`pillar_outer_${qTag}${side}`, makeRoundedBox(L.wallThick * 1.08, winH + 0.09 * S, 0.075 * S, 0.012 * S, 2, 2.4), matWood);
            pOuter.position.set(wallX, L.beltlineY + (winH + 0.09 * S) * 0.5, qTag === 'f' ? zEnd - 0.04 * S : zStart + 0.04 * S);
            const pInner = makeMesh(`pillar_jamb_${qTag}${side}`, makeRoundedBox(L.wallThick * 1.08, winH + 0.09 * S, 0.075 * S, 0.012 * S, 2, 2.4), matWood);
            pInner.position.set(wallX, L.beltlineY + (winH + 0.09 * S) * 0.5, qTag === 'f' ? zStart + 0.04 * S : zEnd - 0.04 * S);

            // Window lintel, sill molding, clear glass pane & rolled leather shade
            const lintel = makeMesh(`win_lintel_${qTag}${side}`, makeRoundedBox(L.wallThick * 1.12, 0.08 * S, segLen, 0.010 * S, 2, 2.4), matWood);
            lintel.position.set(wallX, L.roofY - 0.045 * S, zMid);
            const beltMold = makeMesh(`belt_mold_${qTag}${side}`, makeRoundedBox(L.wallThick * 1.32, 0.048 * S, segLen + 0.01 * S, 0.010 * S, 2, 2.4), matBrass);
            beltMold.position.set(wallX + sgn * 0.008 * S, L.beltlineY, zMid);

            const glassW = Math.max(0.18 * S, segLen - 0.14 * S);
            const qGlass = makeMesh(`side_glass_${qTag}${side}`, makeRoundedBox(0.014 * S, winH - 0.02 * S, glassW, 0.003 * S, 1, 2.4), matGlass, false);
            qGlass.position.set(wallX, L.beltlineY + winH * 0.5, zMid);

            const shadeRoll = makeMesh(`win_shade_${qTag}${side}`, makeRoundedBox(0.055 * S, 0.055 * S, glassW + 0.02 * S, 0.022 * S, 2, 2.4), matLeather);
            shadeRoll.position.set(wallX + sgn * 0.012 * S, L.roofY - 0.115 * S, zMid);

            chassisPivot.add(lowerQ, pOuter, pInner, lintel, beltMold, qGlass, shadeRoll);
        }
    }

    // ---- 4. Cabin Interior (Facing Leather Benches + Ceiling Lamp) ----
    for (const [bTag, bz, dir] of [['front', L.cabinHalfL - 0.28 * S, -1], ['rear', -L.cabinHalfL + 0.28 * S, 1]]) {
        const seatBase = makeMesh(`interior_bench_${bTag}`, makeRoundedBox(L.cabinW - 0.16 * S, 0.34 * S, 0.42 * S, 0.02 * S, 2, 2.4), matWood);
        seatBase.position.set(0, L.cabinFloorY + 0.21 * S, bz);
        const cushion = makeMesh(`interior_cushion_${bTag}`, makeRoundedBox(L.cabinW - 0.18 * S, 0.11 * S, 0.40 * S, 0.036 * S, 2, 2.6), matCushion);
        cushion.position.set(0, L.cabinFloorY + 0.42 * S, bz);
        const backrest = makeMesh(`interior_backrest_${bTag}`, makeRoundedBox(L.cabinW - 0.18 * S, 0.48 * S, 0.09 * S, 0.028 * S, 2, 2.6), matCushion);
        backrest.position.set(0, L.cabinFloorY + 0.66 * S, bz - dir * 0.17 * S);
        chassisPivot.add(seatBase, cushion, backrest);
    }
    const domeLamp = makeMesh('cabin_dome_lamp', makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.022 * S, 2, 2.4), matLantern, false);
    domeLamp.position.set(0, L.roofY - 0.09 * S, 0);
    chassisPivot.add(domeLamp);

    // ---- 5. Articulated Left & Right Cabin Doors (Hinged at Front Edge, Zeroed Pivots) ----
    const openRad = openAmount * (68 * Math.PI / 180);
    const doorLowerH = L.beltlineY - L.doorBotY;
    const doorWinH = (L.roofY - 0.09 * S) - L.beltlineY;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.cabinHalfW - L.wallThick * 0.5), L.doorBotY, L.doorFrontZ], {
            role: 'vehicle_door', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-72, 0] : [0, 72] },
            defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn > 0 ? -openRad : openRad, 0] });

        const dPanel = markNamedPart(makeMesh(`door_${side}_panel`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick * 0.96, doorLowerH, L.doorW - 0.02 * S, 0.012 * S, 2, 2.4)), matBody));
        dPanel.position.set(0, doorLowerH * 0.5, -L.doorW * 0.5);
        doorHost.add(dPanel);

        // Mounted 512px Overland Mail livery decal on outer door panel
        mountSurfaceDecal(`door_${side}_livery`, dPanel, doorLiveryMat, [L.doorW * 0.78, doorLowerH * 0.74], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorHost
        });

        // Door upper window sash (4-bar frame + glass)
        const sashThick = L.wallThick * 0.84;
        const sashF = makeMesh(`door_${side}_sash_f`, makeRoundedBox(sashThick, doorWinH, 0.055 * S, 0.008 * S, 2, 2.4), matWood);
        sashF.position.set(0, doorLowerH + doorWinH * 0.5, -0.038 * S);
        const sashR = makeMesh(`door_${side}_sash_r`, makeRoundedBox(sashThick, doorWinH, 0.055 * S, 0.008 * S, 2, 2.4), matWood);
        sashR.position.set(0, doorLowerH + doorWinH * 0.5, -L.doorW + 0.038 * S);
        const sashTop = makeMesh(`door_${side}_sash_top`, makeRoundedBox(sashThick, 0.055 * S, L.doorW - 0.02 * S, 0.008 * S, 2, 2.4), matWood);
        sashTop.position.set(0, doorLowerH + doorWinH - 0.028 * S, -L.doorW * 0.5);
        const sashMold = makeMesh(`door_${side}_belt_trim`, makeRoundedBox(L.wallThick * 1.24, 0.042 * S, L.doorW - 0.02 * S, 0.008 * S, 2, 2.4), matBrass);
        sashMold.position.set(sgn * 0.008 * S, doorLowerH, -L.doorW * 0.5);
        const dGlass = makeMesh(`door_${side}_glass`, makeRoundedBox(0.012 * S, doorWinH - 0.06 * S, L.doorW - 0.13 * S, 0.003 * S, 1, 2.4), matGlass, false);
        dGlass.position.set(0, doorLowerH + doorWinH * 0.5 - 0.01 * S, -L.doorW * 0.5);

        // Brass L-handle + twin iron strap hinges
        const handleStem = makeMesh(`door_${side}_handle_stem`, makeRoundedBox(0.045 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.4), matBrass);
        handleStem.position.set(sgn * (L.wallThick * 0.5 + 0.02 * S), doorLowerH - 0.07 * S, -L.doorW + 0.09 * S);
        const handleGrip = makeMesh(`door_${side}_handle_grip`, makeRoundedBox(0.022 * S, 0.024 * S, 0.105 * S, 0.008 * S, 2, 2.4), matBrass);
        handleGrip.position.set(sgn * (L.wallThick * 0.5 + 0.045 * S), doorLowerH - 0.07 * S, -L.doorW + 0.13 * S);
        doorHost.add(sashF, sashR, sashTop, sashMold, dGlass, handleStem, handleGrip);

        for (const hy of [0.14 * S, doorLowerH - 0.12 * S]) {
            const hinge = makeMesh(`door_${side}_hinge_${hy > 0.25 * S ? 't' : 'b'}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.12 * S, 0.006 * S, 1, 2.4), matIron);
            hinge.position.set(sgn * (L.wallThick * 0.5 + 0.008 * S), hy, -0.055 * S);
            doorHost.add(hinge);
        }
    }

    // ---- 6. Driver's Elevated Box, Front Leather Boot, Footboard, Brake Lever & Coach Whip (Asymmetry) ----
    const frontBoot = markNamedPart(makeMesh('front_leather_boot', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.88, 0.62 * S, 0.56 * S, 0.032 * S, 2, 2.4, 0.82)), matLeather));
    frontBoot.position.set(0, L.cabinFloorY + 0.38 * S, L.cabinHalfL + 0.24 * S);
    const driverDeck = makeMesh('driver_footboard', makeRoundedBox(L.cabinW * 0.94, 0.075 * S, 0.62 * S, 0.014 * S, 2, 2.4), matWood);
    driverDeck.position.set(0, L.beltlineY + 0.04 * S, L.cabinHalfL + 0.28 * S);

    // Angled front splash-guard with "U.S. MAIL · CONCORD" nameplate decal
    const splashGuard = makeMesh('driver_splash_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.90, 0.34 * S, 0.055 * S, 0.014 * S, 2, 2.4)), matBody);
    splashGuard.position.set(0, L.beltlineY + 0.22 * S, L.cabinHalfL + 0.56 * S);
    splashGuard.rotation.x = 0.22;
    chassisPivot.add(frontBoot, driverDeck, splashGuard);
    mountSurfaceDecal('front_banner_decal', splashGuard, frontBannerMat, [L.cabinW * 0.78, 0.20 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Driver's high bench seat + brass armrests
    const driverBox = makeMesh('driver_seat_box', makeRoundedBox(L.cabinW * 0.86, 0.26 * S, 0.42 * S, 0.018 * S, 2, 2.4), matWood);
    driverBox.position.set(0, L.driverSeatY - 0.14 * S, L.driverSeatZ);
    const driverCushion = makeMesh('driver_seat_cushion', makeRoundedBox(L.cabinW * 0.84, 0.11 * S, 0.40 * S, 0.036 * S, 2, 2.6), matCushion);
    driverCushion.position.set(0, L.driverSeatY + 0.03 * S, L.driverSeatZ);
    const driverBack = makeMesh('driver_seat_back', makeRoundedBox(L.cabinW * 0.84, 0.28 * S, 0.075 * S, 0.022 * S, 2, 2.5), matLeather);
    driverBack.position.set(0, L.driverSeatY + 0.20 * S, L.driverSeatZ - 0.18 * S);
    chassisPivot.add(driverBox, driverCushion, driverBack);

    for (const sgn of [-1, 1]) {
        const ax = sgn * (L.cabinHalfW * 0.86);
        makeStrutBetween(`driver_arm_post_${sgn > 0 ? 'l' : 'r'}`, [ax, L.driverSeatY - 0.02 * S, L.driverSeatZ + 0.16 * S], [ax, L.driverSeatY + 0.26 * S, L.driverSeatZ + 0.14 * S], 0.015 * S, matBrass, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
        makeStrutBetween(`driver_arm_rail_${sgn > 0 ? 'l' : 'r'}`, [ax, L.driverSeatY + 0.26 * S, L.driverSeatZ + 0.14 * S], [ax, L.driverSeatY + 0.26 * S, L.driverSeatZ - 0.18 * S], 0.015 * S, matBrass, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
    }

    // Asymmetric focal accents on right (-X) side: tall iron hand-brake lever + slender curved coach whip
    makeStrutBetween('hand_brake_lever', [-L.cabinHalfW - 0.03 * S, L.beltlineY - 0.05 * S, L.driverSeatZ + 0.02 * S], [-L.cabinHalfW - 0.09 * S, L.driverSeatY + 0.46 * S, L.driverSeatZ + 0.16 * S], 0.016 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
    const brakeGrip = makeMesh('hand_brake_grip', makeRoundedBox(0.038 * S, 0.11 * S, 0.038 * S, 0.014 * S, 2, 2.4), matBrass);
    brakeGrip.position.set(-L.cabinHalfW - 0.09 * S, L.driverSeatY + 0.47 * S, L.driverSeatZ + 0.16 * S);
    const whipGeo = makeTaperedTube([
        [-L.cabinHalfW * 0.82, L.beltlineY + 0.16 * S, L.cabinHalfL + 0.50 * S],
        [-L.cabinHalfW * 0.86, L.roofY + 0.18 * S, L.cabinHalfL + 0.54 * S],
        [-L.cabinHalfW * 0.90, L.roofY + 0.58 * S, L.cabinHalfL + 0.44 * S],
        [-L.cabinHalfW * 0.86, L.roofY + 0.72 * S, L.cabinHalfL + 0.28 * S]
    ], [0.018 * S, 0.013 * S, 0.008 * S, 0.004 * S], lodSeg(10, 6), 6);
    chassisPivot.add(brakeGrip, makeMesh('coach_whip', whipGeo, matLeather));
    whipGeo.dispose();

    // ---- 7. Rear Triangular Leather Luggage Boot (Back-3/4 Polish) ----
    const rearBootPts = [
        [0, 0],
        [-0.56 * S, 0.06 * S],
        [-0.46 * S, 0.68 * S],
        [0, 0.78 * S]
    ];
    const rearBootGeo = makeBeveledExtrude(rearBootPts, L.cabinW * 0.84, 0.026 * S, { axis: 'x', cornerRadius: 0.04 * S });
    const rearBoot = markNamedPart(makeMesh('rear_luggage_boot', rearBootGeo, matLeather));
    rearBoot.position.set(0, L.cabinFloorY + 0.12 * S, -L.cabinHalfL + 0.02 * S);
    chassisPivot.add(rearBoot);
    rearBootGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sx = sgn * 0.34 * S;
        makeStrutBetween(`rear_boot_strap_${sgn > 0 ? 'l' : 'r'}`, [sx, L.cabinFloorY + 0.84 * S, -L.cabinHalfL - 0.08 * S], [sx, L.cabinFloorY + 0.20 * S, -L.cabinHalfL - 0.55 * S], 0.022 * S, matWood, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
        const buckle = makeMesh(`rear_boot_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrass);
        buckle.position.set(sx, L.cabinFloorY + 0.48 * S, -L.cabinHalfL - 0.36 * S);
        chassisPivot.add(buckle);
    }

    // ---- 8. Cambered Roof, Brass Gallery Rail & Optional Roof Luggage ----
    const roofDeck = markNamedPart(makeMesh('cabin_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.12 * S, 0.095 * S, L.cabinLen + 0.14 * S, 0.036 * S, 2, 2.5)), matWood));
    roofDeck.position.set(0, L.roofY + 0.025 * S, 0);
    const roofCrown = makeMesh('cabin_roof_crown', makeRoundedBox(L.cabinW - 0.06 * S, 0.055 * S, L.cabinLen - 0.08 * S, 0.024 * S, 2, 2.6), matLeather);
    roofCrown.position.set(0, L.roofY + 0.075 * S, 0);
    chassisPivot.add(roofDeck, roofCrown);

    // Brass perimeter luggage gallery railing on roof
    const railX = L.cabinHalfW - 0.02 * S;
    const railZFront = L.cabinHalfL - 0.04 * S;
    const railZRear = -L.cabinHalfL + 0.04 * S;
    const railBaseY = L.roofY + 0.07 * S;
    const railTopY = L.roofY + 0.28 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`roof_rail_side_${tag}`, [sgn * railX, railTopY, railZFront], [sgn * railX, railTopY, railZRear], 0.015 * S, matBrass, { embed: 0.01 * S, radialSeg: 6, parent: chassisPivot });
        for (const [pTag, pz] of [['f', railZFront], ['m', 0], ['r', railZRear]]) {
            makeStrutBetween(`roof_post_${tag}_${pTag}`, [sgn * railX, railBaseY, pz], [sgn * railX, railTopY, pz], 0.014 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
        }
    }
    makeStrutBetween('roof_rail_rear', [-railX, railTopY, railZRear], [railX, railTopY, railZRear], 0.015 * S, matBrass, { embed: 0.01 * S, radialSeg: 6, parent: chassisPivot });

    if (hasRoofLuggage) {
        const lugY = L.roofY + 0.10 * S;
        // Large brass-bound steamer trunk (slightly skewed for organic lived-in look)
        const trunk = markNamedPart(makeMesh('roof_steamer_trunk', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.52 * S, 0.026 * S, 2, 2.4)), matLeather));
        trunk.position.set(0.14 * S, lugY + 0.17 * S, -0.34 * S);
        trunk.rotation.y = (rand() - 0.5) * 0.08 + 0.05;
        const trunkBand = makeMesh('roof_trunk_band', makeRoundedBox(0.78 * S, 0.045 * S, 0.54 * S, 0.008 * S, 1, 2.4), matBrass);
        trunkBand.position.set(0.14 * S, lugY + 0.24 * S, -0.34 * S);
        trunkBand.rotation.y = trunk.rotation.y;

        // Leather carpetbag / valise
        const valise = makeMesh('roof_leather_valise', makeRoundedBox(0.42 * S, 0.28 * S, 0.26 * S, 0.042 * S, 2, 2.6), matBody);
        valise.position.set(-0.32 * S, lugY + 0.13 * S, 0.18 * S);
        valise.rotation.y = -0.18;

        // Rolled canvas bedroll strapped across the front roof rack
        const rollGeo = makeLatheProfile([[0, -0.44 * S], [0.115 * S, -0.44 * S], [0.125 * S, 0], [0.115 * S, 0.44 * S], [0, 0.44 * S]], lodSeg(12, 8));
        rollGeo.rotateZ(Math.PI * 0.5);
        const bedroll = makeMesh('roof_canvas_bedroll', rollGeo, matCanvas);
        bedroll.position.set(0.06 * S, lugY + 0.11 * S, 0.52 * S);
        bedroll.rotation.y = 0.07;
        rollGeo.dispose();

        // Iron-bound express strongbox on driver's footbox (left side)
        const strongbox = makeMesh('express_strongbox', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.24 * S, 0.28 * S, 0.016 * S, 2, 2.4)), matIron);
        strongbox.position.set(0.30 * S, L.beltlineY + 0.19 * S, L.cabinHalfL + 0.34 * S);
        const sbClasp = makeMesh('strongbox_clasp', makeRoundedBox(0.08 * S, 0.07 * S, 0.025 * S, 0.006 * S, 1, 2.4), matBrass);
        sbClasp.position.set(0.30 * S, L.beltlineY + 0.20 * S, L.cabinHalfL + 0.48 * S);

        chassisPivot.add(trunk, trunkBand, valise, bedroll, strongbox, sbClasp);
    }

    // ---- 9. Twin Front Brass Coach Lanterns + Rear Marker Lantern ----
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.078 * S, 0], [0.045 * S, 0.055 * S], [0.028 * S, 0.085 * S], [0, 0.095 * S]], 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (L.cabinHalfW + 0.11 * S);
        const ly = L.driverSeatY + 0.16 * S;
        const lz = L.cabinHalfL + 0.34 * S;
        makeStrutBetween(`lantern_bracket_${tag}`, [sgn * (L.cabinHalfW - 0.04 * S), ly - 0.12 * S, lz - 0.04 * S], [lx, ly - 0.08 * S, lz], 0.014 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
        const lBase = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.11 * S, 0.04 * S, 0.11 * S, 0.010 * S, 1, 2.4), matBrass);
        lBase.position.set(lx, ly - 0.075 * S, lz);
        const lCore = makeMesh(`lantern_core_${tag}`, makeRoundedBox(0.078 * S, 0.115 * S, 0.078 * S, 0.018 * S, 2, 2.5), matLantern, false);
        lCore.position.set(lx, ly, lz);
        const lGlass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.115 * S, 0.135 * S, 0.115 * S, 0.014 * S, 1, 2.4), matGlass, false);
        lGlass.position.set(lx, ly, lz);
        const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
        lCap.position.set(lx, ly + 0.068 * S, lz);
        chassisPivot.add(lBase, lCore, lGlass, lCap);
    }
    // Rear left marker lantern
    const rlx = L.cabinHalfW - 0.14 * S;
    const rly = L.roofY - 0.24 * S;
    const rlz = -L.cabinHalfL - 0.08 * S;
    makeStrutBetween('rear_lantern_bracket', [rlx, rly - 0.05 * S, -L.cabinHalfL + 0.02 * S], [rlx, rly - 0.05 * S, rlz], 0.012 * S, matIron, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
    const rlCore = makeMesh('rear_lantern_core', makeRoundedBox(0.065 * S, 0.095 * S, 0.065 * S, 0.014 * S, 1, 2.4), matLantern, false);
    rlCore.position.set(rlx, rly, rlz);
    const rlCap = makeMesh('rear_lantern_cap', lanternCapGeo, matBrass);
    rlCap.position.set(rlx, rly + 0.048 * S, rlz);
    chassisPivot.add(rlCore, rlCap);
    lanternCapGeo.dispose();

    // ---- 10. Four Spoked Wooden Wheels (Axle along Local X, Radial-X AO, Front Steerable) ----
    const buildSpokedWheel = (wheelName, parentPivot, rWheel, side) => {
        const sgn = side === 'l' ? 1 : -1;
        const grp = makeGroup(wheelName);
        const tireTube = 0.028 * S;
        const felloeTube = 0.036 * S;
        const rTireMajor = rWheel - tireTube;
        const rFelloeMajor = rWheel - tireTube * 2.0 - felloeTube * 0.65;

        const tireGeo = new THREE.TorusGeometry(rTireMajor, tireTube, lodSeg(8, 6), lodSeg(22, 14));
        tireGeo.rotateY(Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_iron_tire`, tireGeo, matIronTire));
        tireGeo.dispose();

        const felloeGeo = new THREE.TorusGeometry(rFelloeMajor, felloeTube, lodSeg(8, 6), lodSeg(22, 14));
        felloeGeo.rotateY(Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_wood_felloe`, felloeGeo, matWheelWood));
        felloeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -0.105 * S], [0.062 * S, -0.105 * S], [0.098 * S, -0.045 * S],
            [0.104 * S, 0], [0.092 * S, 0.065 * S], [0.056 * S, 0.115 * S], [0, 0.115 * S]
        ], lodSeg(14, 10));
        hubGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_hub`, hubGeo, matWheelWood));
        hubGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0.095 * S], [0.058 * S, 0.095 * S], [0.050 * S, 0.135 * S], [0.030 * S, 0.150 * S], [0, 0.155 * S]
        ], lodSeg(12, 8));
        capGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        grp.add(makeMesh(`${wheelName}_hubcap`, capGeo, matWheelBrass));
        capGeo.dispose();

        const spokeCount = rWheel > 0.60 * S ? 12 : 10;
        const spokeLen = rFelloeMajor - 0.06 * S;
        const spokeGeo = new THREE.CylinderGeometry(0.015 * S, 0.022 * S, spokeLen, 6);
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const spoke = makeMesh(`${wheelName}_spoke_${i}`, spokeGeo, matWheelWood);
            const rMid = 0.07 * S + spokeLen * 0.5;
            spoke.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
            spoke.rotation.x = ang;
            grp.add(spoke);
        }
        spokeGeo.dispose();

        parentPivot.add(grp);
        return grp;
    };

    const axleConfigs = [
        ['f', L.frontAxleZ, L.rWheelFront, true],
        ['r', L.rearAxleZ, L.rWheelRear, false]
    ];
    for (const [axleTag, zPos, rW, canSteer] of axleConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, rW, zPos], {
                    role: 'wheel_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-28, 28] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, rW, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildSpokedWheel(`wheel_${axleTag}${side}`, wPivot, rW, side);
        }
    }

    // ---- 11. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0.16 * S, L.driverSeatY + 0.08 * S, L.driverSeatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.24 * S, L.cabinFloorY + 0.48 * S, -L.cabinHalfL + 0.30 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.24 * S, L.cabinFloorY + 0.48 * S, L.cabinHalfL - 0.30 * S], [0, Math.PI, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', chassisPivot, [0, L.rWheelFront + 0.14 * S, tongueTipZ + 0.02 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.roofY + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_coach_cabin', type: 'box', parentNode: chassisPivot,
        center: [0, (L.cabinFloorY + L.roofY + (hasRoofLuggage ? 0.36 * S : 0.12 * S)) * 0.5, 0.06 * S],
        halfExtents: [L.cabinHalfW + 0.10 * S, (L.roofY - L.cabinFloorY + (hasRoofLuggage ? 0.36 * S : 0.12 * S)) * 0.5, L.cabinHalfL + 0.54 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_undercarriage', type: 'box', parentNode: chassisPivot,
        center: [0, L.rWheelRear, (L.frontAxleZ + L.rearAxleZ) * 0.5],
        halfExtents: [L.trackHalfW + 0.08 * S, L.rWheelRear, (L.frontAxleZ - L.rearAxleZ) * 0.5 + L.rWheelRear * 0.85],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_draft_tongue', type: 'box', parentNode: chassisPivot,
        center: [0, L.rWheelFront + 0.10 * S, L.frontAxleZ + 0.62 * S],
        halfExtents: [0.58 * S, 0.12 * S, 0.62 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}