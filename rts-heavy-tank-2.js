// Asset: rts_heavy_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Heavy Tracked RTS MBT
export const meta = {
    id: 'rts_heavy_tank',
    name: 'RTS Heavy Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'aimable_turret', 'recoil_cannon', 'tracked_locomotion'],
    sceneTags: ['tank', 'heavy_tank', 'rts', 'military', 'tracked', 'armor', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_division', options: ['olive_division', 'desert_vanguard', 'arctic_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.25 },
        hasReactiveArmor: { type: 'boolean', group: 'structure', default: true },
        hasPintleAndPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Division MBT', values: { colorway: 'olive_division', accentColor: '', barrelLength: 2.35, hasReactiveArmor: true, hasPintleAndPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault Hull', values: { colorway: 'desert_vanguard', accentColor: '', barrelLength: 1.85, hasReactiveArmor: false, hasPintleAndPods: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Siege Overlord', values: { colorway: 'olive_division', accentColor: '', barrelLength: 2.85, hasReactiveArmor: true, hasPintleAndPods: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Recon', values: { colorway: 'arctic_bastion', accentColor: '#00E5FF', barrelLength: 2.35, hasReactiveArmor: true, hasPintleAndPods: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Rocket Tank', values: { colorway: 'desert_vanguard', accentColor: '#FF9E2C', barrelLength: 2.60, hasReactiveArmor: false, hasPintleAndPods: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_armored_apc', 'mobile_artillery_truck', 'field_command_bunker', 'anti_tank_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeCogPoints, makeStrutBetween, buildTrackAssembly,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_division', 'desert_vanguard', 'arctic_bastion'], 'olive_division');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.85, 2.85, 2.35);
    const hasReactiveArmor = options.hasReactiveArmor !== undefined ? Boolean(options.hasReactiveArmor) : true;
    const hasPintleAndPods = options.hasPintleAndPods !== undefined ? Boolean(options.hasPintleAndPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasReactiveArmor, hasPintleAndPods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_division: { armor: '#4F5D43', trim: '#343C2E', era: '#5D6C4E', stowage: '#7C6848', accent: '#FF9E2C', code: '04', emblem: '#E5B84B' },
        desert_vanguard: { armor: '#C4A676', trim: '#6B583E', era: '#B39362', stowage: '#5B4A34', accent: '#FF8C24', code: '17', emblem: '#3A3126' },
        arctic_bastion: { armor: '#C9D3DC', trim: '#46525E', era: '#AEB9C4', stowage: '#4E5B68', accent: '#00E5FF', code: '09', emblem: '#2B3642' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_division;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        hullL: 4.46 * S,
        hullW: 2.02 * S,
        hullBotY: 0.34 * S,
        hullDeckY: 1.18 * S,
        trackX: 1.16 * S,
        trackCenterY: 0.36 * S,
        zFrontTrack: 1.88 * S,
        zRearTrack: -1.88 * S,
        rRoadWheel: 0.27 * S,
        rSprocket: 0.31 * S,
        beltW: 0.56 * S,
        beltThick: 0.062 * S,
        fenderY: 0.90 * S,
        fenderOuterX: 1.50 * S,
        turretZ: -0.06 * S,
        turretBaseY: 1.24 * S,
        turretH: 0.68 * S,
        turretHalfW: 1.06 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.095 * S,
        recoilStroke: 0.34 * S,
        hasReactiveArmor,
        hasPintleAndPods
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.50, metalness: 0.16,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matEra = makeMat('mat_tank_era', 'primary_surface', {
        color: pal.era, roughness: 0.56, metalness: 0.12, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.14, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: '#525A64', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGunmetal = makeMat('mat_tank_gunmetal', 'metal_hardware', {
        color: '#394048', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWheel = makeMat('mat_tank_wheel', 'metal_hardware', {
        color: pal.trim, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.65, aoAxis: 'radial_x'
    });
    const matTireRim = makeMat('mat_tank_tire_rim', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#262A30', roughness: 0.86, metalness: 0.08, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#464D56', roughness: 0.44, metalness: 0.46, hdrMetalness: 0.72
    });
    const matStowage = makeMat('mat_tank_stowage', 'cloth_accent', {
        color: pal.stowage, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matOptics = makeMat('mat_tank_optics', 'glass_clear', {
        color: '#4CC9F0', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matSensorGlow = makeMat('mat_tank_sensor_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.35, nightEmissive: accentHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('mat_decal_tank_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.emblem;
        ctx.fillRect(28, h * 0.22, 18, h * 0.56);
        ctx.fillRect(58, h * 0.30, 10, h * 0.40);
        ctx.beginPath();
        ctx.moveTo(156, h * 0.20);
        ctx.lineTo(192, h * 0.78);
        ctx.lineTo(120, h * 0.78);
        ctx.closePath();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.emblem;
        ctx.stroke();
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 224, h * 0.52, 240);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, transparent: true, alphaTest: 0.15 });

    const decalRoofMat = makeCanvasDecal('mat_decal_tank_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.emblem;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.emblem;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOut = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const aIn = aOut + Math.PI / 5;
            const ox = w * 0.5 + Math.cos(aOut) * w * 0.28;
            const oy = h * 0.5 + Math.sin(aOut) * h * 0.28;
            const ix = w * 0.5 + Math.cos(aIn) * w * 0.12;
            const iy = h * 0.5 + Math.sin(aIn) * h * 0.12;
            if (i === 0) ctx.moveTo(ox, oy);
            else ctx.lineTo(ox, oy);
            ctx.lineTo(ix, iy);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.06, transparent: true, clipCircle: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_division;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_era) matByName.mat_tank_era.color.set(p.era);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_wheel) matByName.mat_tank_wheel.color.set(p.trim);
        if (matByName.mat_tank_stowage) matByName.mat_tank_stowage.color.set(p.stowage);
        if (matByName.mat_tank_sensor_glow) {
            matByName.mat_tank_sensor_glow.color.set(ax);
            setDayEmissive(matByName.mat_tank_sensor_glow, ax, 0.35);
            setNightEmissive(matByName.mat_tank_sensor_glow, ax, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullPts = [
        [-2.18 * S, 0.44 * S],
        [-2.24 * S, 0.92 * S],
        [-1.96 * S, L.hullDeckY],
        [1.18 * S, L.hullDeckY],
        [2.24 * S, 0.86 * S],
        [2.08 * S, 0.48 * S],
        [1.58 * S, L.hullBotY],
        [-1.78 * S, L.hullBotY]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, L.hullW, 0.045 * S, {
        axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2, creaseDeg: 32
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.90, 0.08 * S, 1.12 * S, 0.018 * S, 2, 2.4)), matEra);
    glacisPlate.position.set(0, 1.03 * S, 1.66 * S);
    glacisPlate.rotation.x = 0.29;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh('driver_periscope_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.48 * S, 0.028 * S, 2, 2.4)), matTrim);
    driverHood.position.set(0.36 * S, L.hullDeckY + 0.04 * S, 1.02 * S);
    const driverVisor = makeMesh('driver_visor_glass', makeRoundedBox(0.42 * S, 0.07 * S, 0.06 * S, 0.012 * S, 1, 2.5), matOptics, false);
    driverVisor.position.set(0.36 * S, L.hullDeckY + 0.055 * S, 1.25 * S);
    chassisPivot.add(driverHood, driverVisor);

    const engDeck = makeMesh('rear_engine_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.94, 0.08 * S, 1.12 * S, 0.02 * S, 2, 2.4)), matTrim);
    engDeck.position.set(0, L.hullDeckY + 0.02 * S, -1.44 * S);
    chassisPivot.add(engDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grille = makeMesh(`engine_grille_${tag}`, makeRecessedPanel(0.74 * S, 0.07 * S, 0.86 * S, 0.045 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matSteel);
        grille.position.set(sgn * 0.46 * S, L.hullDeckY + 0.058 * S, -1.46 * S);
        chassisPivot.add(grille);

        const fender = makeMesh(`track_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.beltW + 0.12 * S, 0.11 * S, 4.22 * S, 0.022 * S, 2, 2.4)), matArmor);
        fender.position.set(sgn * L.trackX, L.fenderY, 0.02 * S);
        chassisPivot.add(fender);

        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.44 * S, 3.86 * S, 0.018 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.fenderOuterX - 0.02 * S), L.fenderY - 0.20 * S, -0.02 * S);
        chassisPivot.add(skirt);

        const mudFront = makeMesh(`mudflap_front_${tag}`, makeRoundedBox(L.beltW + 0.08 * S, 0.24 * S, 0.06 * S, 0.012 * S, 1, 2.4), matTrim);
        mudFront.position.set(sgn * L.trackX, L.fenderY - 0.08 * S, 2.13 * S);
        mudFront.rotation.x = -0.34;
        const mudRear = makeMesh(`mudflap_rear_${tag}`, makeRoundedBox(L.beltW + 0.08 * S, 0.26 * S, 0.06 * S, 0.012 * S, 1, 2.4), matTrim);
        mudRear.position.set(sgn * L.trackX, L.fenderY - 0.10 * S, -2.08 * S);
        mudRear.rotation.x = 0.22;
        chassisPivot.add(mudFront, mudRear);

        const hlHousing = makeMesh(`headlight_cage_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.16 * S, 0.024 * S, 0.05 * S, 0.008 * S), matTrim);
        hlHousing.position.set(sgn * 1.12 * S, L.fenderY + 0.11 * S, 1.98 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.10 * S, 0.04 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 1.12 * S, L.fenderY + 0.11 * S, 2.04 * S);
        chassisPivot.add(hlHousing, hlLens);

        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.12 * S, 0.16 * S, 0.22 * S, 0.024 * S, 1, 2.4), matSteel);
        shackle.position.set(sgn * 0.68 * S, 0.64 * S, 2.14 * S);
        chassisPivot.add(shackle);

        const muffler = makeMesh(`rear_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.56 * S, 0.03 * S, 2, 2.4)), matGunmetal);
        muffler.position.set(sgn * 0.84 * S, 0.96 * S, -2.14 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.045 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 1.18 * S, L.fenderY + 0.08 * S, -2.08 * S);
        chassisPivot.add(muffler, tlLens);

        if (hasReactiveArmor) {
            for (let b = 0; b < 5; b++) {
                const zBrick = -1.28 * S + b * 0.64 * S;
                const eraBrick = makeMesh(`era_skirt_${tag}_${b}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.34 * S, 0.56 * S, 0.016 * S, 2, 2.3)), matEra);
                eraBrick.position.set(sgn * (L.fenderOuterX + 0.035 * S), L.fenderY - 0.18 * S, zBrick);
                chassisPivot.add(eraBrick);
            }
        }
    }

    const rDrum = 0.19 * S;
    const drumLen = 0.68 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumLen * 0.5], [rDrum * 0.92, -drumLen * 0.5], [rDrum, -drumLen * 0.44],
        [rDrum, -drumLen * 0.18], [rDrum * 1.05, -drumLen * 0.14], [rDrum, -drumLen * 0.10],
        [rDrum, drumLen * 0.10], [rDrum * 1.05, drumLen * 0.14], [rDrum, drumLen * 0.18],
        [rDrum, drumLen * 0.44], [rDrum * 0.92, drumLen * 0.5], [0, drumLen * 0.5]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matArmor);
        drum.position.set(sgn * 0.46 * S, 0.92 * S, -2.30 * S);
        chassisPivot.add(drum);
        makeStrutBetween(`drum_bracket_${tag}_a`, [sgn * 0.26 * S, 0.88 * S, -2.12 * S], [sgn * 0.26 * S, 0.88 * S, -2.30 * S], 0.028 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`drum_bracket_${tag}_b`, [sgn * 0.66 * S, 0.88 * S, -2.12 * S], [sgn * 0.66 * S, 0.88 * S, -2.30 * S], 0.028 * S, matSteel, { parent: chassisPivot });
    }
    drumGeo.dispose();

    const roadWheelGeo = makeLatheProfile([
        [0, -L.beltW * 0.42], [L.rRoadWheel * 0.52, -L.beltW * 0.42], [L.rRoadWheel * 0.82, -L.beltW * 0.36],
        [L.rRoadWheel * 0.86, -L.beltW * 0.16], [L.rRoadWheel * 0.86, L.beltW * 0.16],
        [L.rRoadWheel * 0.82, L.beltW * 0.36], [L.rRoadWheel * 0.52, L.beltW * 0.42], [0, L.beltW * 0.42]
    ], 14);
    roadWheelGeo.rotateZ(Math.PI * 0.5);
    const roadTireGeo = makeLatheProfile([
        [L.rRoadWheel * 0.80, -L.beltW * 0.38], [L.rRoadWheel, -L.beltW * 0.35],
        [L.rRoadWheel, L.beltW * 0.35], [L.rRoadWheel * 0.80, L.beltW * 0.38],
        [L.rRoadWheel * 0.80, -L.beltW * 0.38]
    ], 16);
    roadTireGeo.rotateZ(Math.PI * 0.5);

    const cogPts = makeCogPoints(12, L.rSprocket, L.rSprocket * 0.78, 0.48);
    const sprocketGeo = makeBeveledExtrude(cogPts, L.beltW * 0.78, 0.015 * S, { axis: 'x', bevelSegments: 1 });
    const hubGeo = makeLatheProfile([
        [0, -L.beltW * 0.46], [L.rSprocket * 0.44, -L.beltW * 0.46], [L.rSprocket * 0.50, -L.beltW * 0.30],
        [L.rSprocket * 0.50, L.beltW * 0.30], [L.rSprocket * 0.44, L.beltW * 0.46], [0, L.beltW * 0.46]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `track_${side}`, chassisPivot, L.zFrontTrack, L.zRearTrack,
            L.trackCenterY, L.rSprocket, L.beltW, L.beltThick, 12, matTrackBelt, matTrackPad
        );
        trackGrp.position.x = sgn * L.trackX;

        const frontPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zFrontTrack], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        frontPivot.add(makeMesh(`idler_hub_${side}`, hubGeo, matWheel), makeMesh(`idler_rim_${side}`, roadTireGeo, matTireRim));
        makeStrutBetween(`idler_axle_${side}`, [sgn * 0.88 * S, L.trackCenterY + 0.04 * S, L.zFrontTrack], [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zFrontTrack], 0.065 * S, matSteel, { parent: chassisPivot });

        const rearPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zRearTrack], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        rearPivot.add(makeMesh(`sprocket_gear_${side}`, sprocketGeo, matWheel), makeMesh(`sprocket_hub_${side}`, hubGeo, matSteel));
        makeStrutBetween(`sprocket_axle_${side}`, [sgn * 0.88 * S, L.trackCenterY + 0.04 * S, L.zRearTrack], [sgn * L.trackX, L.trackCenterY + 0.04 * S, L.zRearTrack], 0.075 * S, matSteel, { parent: chassisPivot });

        for (let w = 0; w < 5; w++) {
            const zW = -1.24 * S + w * 0.62 * S;
            const rwGrp = makeGroup(`road_wheel_${side}_${w}`);
            rwGrp.position.set(sgn * L.trackX, L.trackCenterY - 0.04 * S, zW);
            rwGrp.add(makeMesh(`road_wheel_disc_${side}_${w}`, roadWheelGeo, matWheel), makeMesh(`road_wheel_tire_${side}_${w}`, roadTireGeo, matTireRim));
            chassisPivot.add(rwGrp);
            makeStrutBetween(`susp_arm_${side}_${w}`, [sgn * 0.90 * S, L.hullBotY + 0.08 * S, zW], [sgn * L.trackX, L.trackCenterY - 0.04 * S, zW], 0.045 * S, matSteel, { parent: chassisPivot });
        }
    }
    roadWheelGeo.dispose();
    roadTireGeo.dispose();
    sprocketGeo.dispose();
    hubGeo.dispose();

    const turretRingGeo = makeLatheProfile([
        [0, 0], [0.96 * S, 0], [0.96 * S, 0.14 * S], [0.88 * S, 0.16 * S], [0, 0.16 * S]
    ], 24);
    const turretRing = makeMesh('turret_slew_ring', turretRingGeo, matGunmetal);
    turretRing.position.set(0, L.hullDeckY - 0.04 * S, L.turretZ);
    chassisPivot.add(turretRing);
    turretRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const makeTurretSection = (halfW, topHalfW, botY, topY, chineY) => [
        [-halfW, chineY], [-topHalfW, topY], [topHalfW, topY],
        [halfW, chineY], [halfW * 0.88, botY], [-halfW * 0.88, botY]
    ];
    const turretPath = [
        [0, 0, -1.42 * S], [0, 0, -0.78 * S], [0, 0, 0.36 * S], [0, 0, 0.96 * S], [0, 0, 1.18 * S]
    ];
    const turretStations = [
        { t: 0.0, profile: makeTurretSection(0.76 * S, 0.68 * S, 0.08 * S, L.turretH * 0.94, L.turretH * 0.56) },
        { t: 0.25, profile: makeTurretSection(L.turretHalfW, 0.88 * S, 0.02 * S, L.turretH, L.turretH * 0.54) },
        { t: 0.68, profile: makeTurretSection(L.turretHalfW, 0.86 * S, 0.02 * S, L.turretH, L.turretH * 0.52) },
        { t: 0.91, profile: makeTurretSection(0.72 * S, 0.56 * S, 0.06 * S, L.turretH * 0.92, L.turretH * 0.50) },
        { t: 1.0, profile: makeTurretSection(0.46 * S, 0.38 * S, 0.10 * S, L.turretH * 0.82, L.turretH * 0.48) }
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeLoftSurface(turretPath, turretStations, {
        tubularSeg: 16, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    }));
    const turretHull = markNamedPart(makeMesh('turret_armor_body', turretGeo, matArmor));
    turretPivot.add(turretHull);
    turretGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePlate = makeMesh(`turret_side_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.36 * S, 1.24 * S, 0.016 * S, 2, 2.3)), matArmor);
        sidePlate.position.set(sgn * (L.turretHalfW - 0.02 * S), L.turretH * 0.50, -0.18 * S);
        turretPivot.add(sidePlate);
        mountSurfaceDecal(`decal_turret_side_${tag}`, sidePlate, decalSideMat, [0.84 * S, 0.32 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: turretPivot
        });
    }

    const roofDeck = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.06 * S, 1.48 * S, 0.018 * S, 2, 2.4)), matArmor);
    roofDeck.position.set(0, L.turretH + 0.01 * S, -0.22 * S);
    turretPivot.add(roofDeck);
    mountSurfaceDecal('decal_turret_roof', roofDeck, decalRoofMat, [0.58 * S, 0.58 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.24 * S], parent: turretPivot
    });

    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.12 * S], [0.28 * S, 0.16 * S], [0, 0.16 * S]
    ], 16);
    const cupola = makeMesh('commander_cupola', cupolaGeo, matTrim);
    cupola.position.set(0.38 * S, L.turretH + 0.02 * S, -0.24 * S);
    turretPivot.add(cupola);
    cupolaGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.38 * S, L.turretH + 0.18 * S, -0.50 * S], {
        role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-105, 0] }
    }));
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.26 * S, 0.055 * S], [0, 0.065 * S]
    ], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchLidGeo, matArmor);
    hatchLid.position.set(0, 0, 0.26 * S);
    hatchPivot.add(hatchLid);
    hatchLidGeo.dispose();

    const opticsPod = makeMesh('gunner_optics_box', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.22 * S, 0.36 * S, 0.024 * S, 2, 2.4)), matTrim);
    opticsPod.position.set(-0.46 * S, L.turretH + 0.12 * S, 0.36 * S);
    const opticsLens = makeMesh('gunner_optics_lens', makeRoundedBox(0.24 * S, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.6), matSensorGlow, false);
    opticsLens.position.set(-0.46 * S, L.turretH + 0.12 * S, 0.54 * S);
    turretPivot.add(opticsPod, opticsLens);

    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(1.36 * S, 0.34 * S, 0.44 * S, 0.045 * S, 0.26 * S, 0.01 * S, { upAxis: '+y' }), matGunmetal);
    bustleRack.position.set(0, L.turretH * 0.58, -1.56 * S);
    const stowCrate = makeMesh('bustle_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.32 * S, 0.022 * S, 2, 2.4)), matStowage);
    stowCrate.position.set(-0.30 * S, L.turretH * 0.64, -1.56 * S);
    const bedrollGeo = makeLatheProfile([
        [0, -0.28 * S], [0.11 * S, -0.28 * S], [0.125 * S, 0], [0.11 * S, 0.28 * S], [0, 0.28 * S]
    ], 12);
    bedrollGeo.rotateZ(Math.PI * 0.5);
    const bedroll = makeMesh('bustle_bedroll', bedrollGeo, matStowage);
    bedroll.position.set(0.32 * S, L.turretH * 0.66, -1.56 * S);
    bedroll.rotation.y = 0.08;
    turretPivot.add(bustleRack, stowCrate, bedroll);
    bedrollGeo.dispose();

    const antBase = makeMesh('radio_antenna_base', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.4), matSteel);
    antBase.position.set(0.66 * S, L.turretH + 0.06 * S, -1.04 * S);
    turretPivot.add(antBase);
    makeStrutBetween('radio_whip_antenna', [0.66 * S, L.turretH + 0.10 * S, -1.04 * S], [0.74 * S, L.turretH + 1.38 * S, -1.24 * S], [0.018 * S, 0.007 * S], matGunmetal, { parent: turretPivot });

    if (hasReactiveArmor) {
        const smokeGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.045 * S, 0.22 * S], [0.036 * S, 0.24 * S], [0, 0.24 * S]
        ], 10);
        smokeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheekEra = makeMesh(`turret_cheek_era_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.54 * S, 0.02 * S, 2, 2.3)), matEra);
            cheekEra.position.set(sgn * 0.80 * S, L.turretH * 0.50, 0.72 * S);
            cheekEra.rotation.y = sgn * 0.48;
            turretPivot.add(cheekEra);
            for (let t = 0; t < 3; t++) {
                const tube = makeMesh(`smoke_launcher_${tag}_${t}`, smokeGeo, matSteel);
                tube.position.set(sgn * (L.turretHalfW + 0.04 * S), L.turretH * 0.64 + t * 0.03 * S, 0.34 * S - t * 0.10 * S);
                tube.rotation.set(-0.36, sgn * 0.34, 0);
                turretPivot.add(tube);
            }
        }
        smokeGeo.dispose();
    }

    if (hasPintleAndPods) {
        const pintlePivot = markNamedPart(mountPivotAtLocal('pintle_pivot', turretPivot, [-0.36 * S, L.turretH + 0.04 * S, -0.34 * S], {
            role: 'secondary_turret', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const pintlePost = makeMesh('pintle_pedestal', makeRoundedBox(0.14 * S, 0.26 * S, 0.14 * S, 0.02 * S, 1, 2.4), matSteel);
        pintlePost.position.set(0, 0.12 * S, 0);
        const pintleRec = makeMesh('pintle_mg_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.15 * S, 0.48 * S, 0.02 * S, 2, 2.4)), matGunmetal);
        pintleRec.position.set(0, 0.28 * S, 0.04 * S);
        const pintleAmmo = makeMesh('pintle_ammo_box', makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.018 * S, 1, 2.4), matEra);
        pintleAmmo.position.set(-0.14 * S, 0.26 * S, 0.02 * S);
        const pintleBarrelGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.52 * S], [0.030 * S, 0.56 * S], [0, 0.56 * S]
        ], 10);
        pintleBarrelGeo.rotateX(Math.PI * 0.5);
        const pintleBarrel = makeMesh('pintle_mg_barrel', pintleBarrelGeo, matSteel);
        pintleBarrel.position.set(0, 0.29 * S, 0.26 * S);
        pintlePivot.add(pintlePost, pintleRec, pintleAmmo, pintleBarrel);
        pintleBarrelGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`pod_pylon_${tag}`, [sgn * (L.turretHalfW - 0.06 * S), L.turretH * 0.56, -0.44 * S], [sgn * (L.turretHalfW + 0.22 * S), L.turretH * 0.62, -0.44 * S], 0.055 * S, matSteel, { parent: turretPivot });
            const podBox = makeMesh(`missile_pod_${tag}`, makeRecessedPanel(0.34 * S, 0.34 * S, 0.78 * S, 0.036 * S, 0.08 * S, 0.012 * S), matTrim);
            podBox.position.set(sgn * (L.turretHalfW + 0.32 * S), L.turretH * 0.64, -0.42 * S);
            const podCap = makeMesh(`missile_pod_sensor_${tag}`, makeRoundedBox(0.22 * S, 0.06 * S, 0.04 * S, 0.01 * S, 1, 2.5), matSensorGlow, false);
            podCap.position.set(sgn * (L.turretHalfW + 0.32 * S), L.turretH * 0.82, -0.04 * S);
            turretPivot.add(podBox, podCap);
        }
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.turretH * 0.50, 1.06 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));
    const mantlet = makeMesh('gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.38 * S, 0.44 * S, 0.045 * S, 2, 2.3)), matTrim);
    mantlet.position.set(0, 0, 0.04 * S);
    const coaxBarrelGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.42 * S], [0, 0.42 * S]], 8);
    coaxBarrelGeo.rotateX(Math.PI * 0.5);
    const coaxBarrel = makeMesh('coax_mg_barrel', coaxBarrelGeo, matGunmetal);
    coaxBarrel.position.set(0.22 * S, 0.04 * S, 0.22 * S);
    barrelPitchPivot.add(mantlet, coaxBarrel);
    coaxBarrelGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.22 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });

    const rB = L.rBarrel;
    const bl = L.barrelLen;
    const barrelGeo = makeLatheProfile([
        [0, -0.14 * S], [rB * 1.48, -0.14 * S], [rB * 1.48, 0.24 * S],
        [rB * 1.15, 0.30 * S], [rB * 1.06, bl * 0.34],
        [rB * 1.48, bl * 0.39], [rB * 1.48, bl * 0.56],
        [rB * 1.02, bl * 0.61], [rB * 0.88, bl * 0.94],
        [rB * 1.12, bl * 0.96], [rB * 1.12, bl], [0, bl]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matGunmetal));
    recoilOffset.add(mainBarrel);
    barrelGeo.dispose();

    const muzzleBrake = makeMesh('muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(rB * 2.85, rB * 2.35, 0.42 * S, 0.025 * S, 2, 2.4)), matSteel);
    muzzleBrake.position.set(0, 0, bl + 0.14 * S);
    const muzzleBore = makeMesh('muzzle_bore_ring', makeRecessedPanel(rB * 2.2, rB * 1.8, 0.08 * S, 0.032 * S, 0.05 * S, 0.008 * S), matGunmetal);
    muzzleBore.position.set(0, 0, bl + 0.33 * S);
    recoilOffset.add(muzzleBrake, muzzleBore);

    addSocket('driver_seat', chassisPivot, [0.36 * S, 0.82 * S, 0.88 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, bl + 0.38 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [-0.36 * S, L.turretH + 0.05 * S, -0.34 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(barrelPitchPivot, { name: 'col_tank_barrel', type: 'box', parentNode: barrelPitchPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rSprocket.toFixed(4)),
            wheelbase: Number((L.zFrontTrack - L.zRearTrack).toFixed(4))
        }
    });
}