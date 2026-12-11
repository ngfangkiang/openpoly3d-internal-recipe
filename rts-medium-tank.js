// Asset: rts_medium_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (tracked + slew/pitch/recoil turret)
// Stylized hero RTS medium tank with sloped glacis, articulated turret, recoil cannon, and modular armor.

export const meta = {
    id: 'rts_medium_tank',
    name: 'RTS Medium Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'recoil_cannon', 'tracked_movement'],
    sceneTags: ['rts', 'tank', 'medium_tank', 'military', 'tracked', 'armored', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_slate', 'vanguard_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.95, min: 1.55, max: 2.45, step: 0.15 },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        hasCommanderMG: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Standard',
            values: { colorway: 'olive_drab', accentColor: '', barrelLength: 1.95, hasSideSkirts: true, hasCommanderMG: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Striker',
            values: { colorway: 'desert_sand', accentColor: '', barrelLength: 1.55, hasSideSkirts: false, hasCommanderMG: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Destroyer',
            values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', barrelLength: 2.45, hasSideSkirts: true, hasCommanderMG: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Recon',
            values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', barrelLength: 1.95, hasSideSkirts: true, hasCommanderMG: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Raider',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelLength: 2.1, hasSideSkirts: false, hasCommanderMG: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_heavy_tank', 'rts_recon_apc', 'rts_rocket_artillery', 'rts_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_slate', 'vanguard_cobalt'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLenRaw = clamp(options.barrelLength, 1.55, 2.45, 1.95);
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const hasCommanderMG = options.hasCommanderMG !== undefined ? Boolean(options.hasCommanderMG) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength: barrelLenRaw, hasSideSkirts, hasCommanderMG, nightMode, scale: S });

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
        olive_drab: { armor: '#4E5D46', trim: '#333B30', accent: '#D4A24C', tarp: '#7C6C54', light: '#FFBE3B', stripe: '#E8D5A3' },
        desert_sand: { armor: '#C2A878', trim: '#5B4E3C', accent: '#D96B27', tarp: '#6A5B47', light: '#FF9E2C', stripe: '#3A3228' },
        arctic_slate: { armor: '#B8C4CE', trim: '#3D4854', accent: '#2F6FD6', tarp: '#54616E', light: '#00E5FF', stripe: '#25313E' },
        vanguard_cobalt: { armor: '#38557A', trim: '#253040', accent: '#00E5FF', tarp: '#48525E', light: '#00E5FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        hullL: 3.56 * S,
        hullW: 1.66 * S,
        sponsonW: 2.52 * S,
        groundClearance: 0.24 * S,
        hullDeckY: 0.92 * S,
        zTrackFront: 1.46 * S,
        zTrackRear: -1.46 * S,
        trackCenterX: 1.04 * S,
        beltW: 0.44 * S,
        beltThick: 0.055 * S,
        rRoadWheel: 0.30 * S,
        trackCenterY: 0.355 * S,
        turretBaseY: 0.93 * S,
        turretZ: 0.08 * S,
        turretW: 1.54 * S,
        turretH: 0.54 * S,
        turretL: 1.72 * S,
        mantletLocalY: 0.28 * S,
        mantletLocalZ: 0.84 * S,
        barrelLength: barrelLenRaw * S,
        rBarrelBase: 0.095 * S,
        rBarrelTip: 0.064 * S,
        recoilStroke: 0.26 * S,
        hasSideSkirts,
        hasCommanderMG
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
        color: '#49515C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tank_accent', 'metal_hardware', {
        color: accentHex, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#23272D', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#3B4148', roughness: 0.72, metalness: 0.28
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.armor, roughness: 0.44, metalness: 0.36, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTarp = makeMat('mat_tank_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_tank_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const decalSide = makeCanvasDecal('mat_tank_decal_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.09);
        ctx.fillRect(w * 0.06, h * 0.73, w * 0.88, h * 0.09);
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.34);
        ctx.lineTo(w * 0.42, h * 0.62);
        ctx.lineTo(w * 0.35, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.46);
        ctx.lineTo(w * 0.21, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.68, h * 0.50, w * 0.40);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06 });

    const decalStar = makeCanvasDecal('mat_tank_decal_top', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOuter = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const aInner = aOuter + Math.PI / 5;
            const x1 = w * 0.5 + Math.cos(aOuter) * w * 0.30;
            const y1 = h * 0.5 + Math.sin(aOuter) * h * 0.30;
            const x2 = w * 0.5 + Math.cos(aInner) * w * 0.13;
            const y2 = h * 0.5 + Math.sin(aInner) * h * 0.13;
            if (i === 0) ctx.moveTo(x1, y1); else ctx.lineTo(x1, y1);
            ctx.lineTo(x2, y2);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.60, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_accent) matByName.mat_tank_accent.color.set(ax);
        if (matByName.mat_tank_tarp) matByName.mat_tank_tarp.color.set(p.tarp);
        if (matByName.mat_tank_light) {
            matByName.mat_tank_light.color.set(lx);
            setDayEmissive(matByName.mat_tank_light, lx, 0.25);
            setNightEmissive(matByName.mat_tank_light, lx, 1.5);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Main sloped armored hull via X-axis beveled extrude (2D u -> +Z, v -> +Y)
    const hullProfile = [
        [1.78 * S, 0.56 * S],
        [1.08 * S, L.hullDeckY],
        [-1.56 * S, L.hullDeckY],
        [-1.78 * S, 0.76 * S],
        [-1.64 * S, 0.34 * S],
        [-1.34 * S, L.groundClearance],
        [1.32 * S, L.groundClearance],
        [1.68 * S, 0.38 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // Upper side sponsons (armored fenders over tracks) + front/rear mudguards
    const sponsonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.14 * S, 3.36 * S, 0.025 * S, 2, 2.4));
    const mudguardFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.06 * S, 0.34 * S, 0.015 * S, 2, 2.5));
    const mudguardRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.06 * S, 0.30 * S, 0.015 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`hull_sponson_${tag}`, sponsonGeo, matArmor);
        sponson.position.set(sgn * (L.hullW * 0.5 + 0.19 * S), L.hullDeckY - 0.09 * S, 0);
        const mgF = makeMesh(`mudguard_front_${tag}`, mudguardFrontGeo, matTrim);
        mgF.position.set(sgn * L.trackCenterX, L.hullDeckY - 0.16 * S, 1.72 * S);
        mgF.rotation.x = 0.42;
        const mgR = makeMesh(`mudguard_rear_${tag}`, mudguardRearGeo, matTrim);
        mgR.position.set(sgn * L.trackCenterX, L.hullDeckY - 0.16 * S, -1.70 * S);
        mgR.rotation.x = -0.36;
        chassisPivot.add(sponson, mgF, mgR);

        // Stowage boxes on fenders (strictly below turret ring clearance)
        const stowBox = makeMesh(`fender_stowage_${tag}`, makeRoundedBox(0.24 * S, 0.14 * S, 0.58 * S, 0.018 * S, 2, 2.5), matTrim);
        stowBox.position.set(sgn * (L.trackCenterX + 0.06 * S), L.hullDeckY + 0.02 * S, -0.78 * S);
        chassisPivot.add(stowBox);
    }
    sponsonGeo.dispose();
    mudguardFrontGeo.dispose();
    mudguardRearGeo.dispose();

    // Front Glacis details: Driver viewport hood, headlights + brush guards, tow shackles, spare track bar
    const driverHood = makeMesh('driver_viewport_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.15 * S, 0.36 * S, 0.022 * S, 2, 2.4)), matArmor);
    driverHood.position.set(0, L.hullDeckY + 0.02 * S, 1.12 * S);
    const driverSlit = makeMesh('driver_optic_slit', makeRecessedPanel(0.32 * S, 0.075 * S, 0.06 * S, 0.016 * S, 0.028 * S, 0.006 * S), matTrim);
    driverSlit.position.set(0, L.hullDeckY + 0.03 * S, 1.29 * S);
    const driverGlass = makeMesh('driver_optic_glass', makeRoundedBox(0.24 * S, 0.042 * S, 0.02 * S, 0.006 * S, 1, 2.6), matLight, false);
    driverGlass.position.set(0, L.hullDeckY + 0.03 * S, 1.31 * S);
    chassisPivot.add(driverHood, driverSlit, driverGlass);

    const towGeo = new THREE.TorusGeometry(0.065 * S, 0.020 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.20 * S, 0.14 * S, 0.12 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlHousing.position.set(sgn * 0.96 * S, L.hullDeckY - 0.03 * S, 1.56 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.96 * S, L.hullDeckY - 0.03 * S, 1.615 * S);
        const hlGuard = makeMesh(`headlight_guard_${tag}`, makeRoundedBox(0.23 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.5), matMetal);
        hlGuard.position.set(sgn * 0.96 * S, L.hullDeckY + 0.045 * S, 1.58 * S);

        const towF = makeMesh(`tow_shackle_f_${tag}`, towGeo, matMetal);
        towF.position.set(sgn * 0.48 * S, 0.47 * S, 1.73 * S);
        towF.rotation.y = Math.PI * 0.5;

        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.18 * S, 0.10 * S, 0.08 * S, 0.018 * S, 0.026 * S, 0.006 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * 0.94 * S, L.hullDeckY - 0.04 * S, -1.62 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.94 * S, L.hullDeckY - 0.04 * S, -1.655 * S);

        chassisPivot.add(hlHousing, hlLens, hlGuard, towF, tlHousing, tlLens);
    }
    towGeo.dispose();

    // Spare track rack on lower front glacis
    const spareTrackBar = makeMesh('glacis_spare_tracks', makeRoundedBox(0.74 * S, 0.18 * S, 0.07 * S, 0.014 * S, 2, 2.4), matTrackPad);
    spareTrackBar.position.set(0, 0.65 * S, 1.56 * S);
    spareTrackBar.rotation.x = -0.48;
    chassisPivot.add(spareTrackBar);

    // Rear Engine Deck (top-down & back_34 richness): recessed radiator louvers, exhausts, twin external fuel drums
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const radGrille = makeMesh(`engine_grille_${tag}`, makeRecessedPanel(0.58 * S, 0.055 * S, 0.54 * S, 0.045 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        radGrille.position.set(sgn * 0.42 * S, L.hullDeckY + 0.012 * S, -1.16 * S);
        chassisPivot.add(radGrille);

        const muffler = makeMesh(`exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.28 * S, 0.02 * S, 2, 2.4)), matMetal);
        muffler.position.set(sgn * 0.62 * S, 0.72 * S, -1.78 * S);
        chassisPivot.add(muffler);
    }

    const drumGeo = makeLatheProfile([
        [0, -0.34 * S], [0.16 * S, -0.34 * S], [0.175 * S, -0.30 * S],
        [0.175 * S, 0.30 * S], [0.16 * S, 0.34 * S], [0, 0.34 * S]
    ], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    const strapGeo = makeRoundedBox(0.05 * S, 0.36 * S, 0.36 * S, 0.012 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`aux_fuel_drum_${tag}`, drumGeo, matArmor);
        drum.position.set(sgn * 0.40 * S, 0.54 * S, -1.86 * S);
        const strap = makeMesh(`aux_drum_strap_${tag}`, strapGeo, matTrim);
        strap.position.set(sgn * 0.40 * S, 0.54 * S, -1.84 * S);
        chassisPivot.add(drum, strap);
    }
    drumGeo.dispose();
    strapGeo.dispose();

    // ---- 2. Tracked Running Gear & Articulated Sprocket/Idler Wheels ----
    const wheelHubGeo = makeLatheProfile([
        [0, -0.18 * S], [0.21 * S, -0.18 * S], [0.23 * S, -0.14 * S],
        [0.23 * S, 0.14 * S], [0.21 * S, 0.18 * S], [0.10 * S, 0.21 * S], [0, 0.21 * S]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);
    const wheelTireGeo = makeLatheProfile([
        [0.20 * S, -0.16 * S], [L.rRoadWheel * 0.94, -0.16 * S],
        [L.rRoadWheel * 0.94, 0.16 * S], [0.20 * S, 0.16 * S], [0.20 * S, -0.16 * S]
    ], 14);
    wheelTireGeo.rotateZ(Math.PI * 0.5);

    const midWheelZs = [0.84 * S, 0.28 * S, -0.28 * S, -0.84 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(
            `track_assembly_${side}`,
            chassisPivot,
            L.zTrackFront,
            L.zTrackRear,
            L.trackCenterY,
            L.rRoadWheel,
            L.beltW,
            L.beltThick,
            14,
            matTrackBelt,
            matTrackPad
        );
        trackAsm.position.x = sgn * L.trackCenterX;

        // Articulated front drive sprockets & rear idlers (standard wheel_fl/fr/rl/rr_pivot)
        for (const [axleTag, zPos] of [['f', L.zTrackFront], ['r', L.zTrackRear]]) {
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            const hub = makeMesh(`sprocket_hub_${axleTag}${side}`, wheelHubGeo, matWheelHub);
            const tire = makeMesh(`sprocket_rim_${axleTag}${side}`, wheelTireGeo, matWheelTire);
            wPivot.add(hub, tire);
            makeStrutBetween(`axle_bridge_${axleTag}${side}`, [sgn * (L.hullW * 0.45), L.trackCenterY, zPos], [sgn * L.trackCenterX, L.trackCenterY, zPos], 0.065 * S, matMetal, { parent: chassisPivot });
        }

        // Middle road wheels with torsion suspension bridges
        midWheelZs.forEach((zPos, idx) => {
            const rWheel = makeGroup(`road_wheel_${side}_${idx}`);
            rWheel.position.set(sgn * L.trackCenterX, L.trackCenterY - 0.02 * S, zPos);
            rWheel.add(
                makeMesh(`road_hub_${side}_${idx}`, wheelHubGeo, matWheelHub),
                makeMesh(`road_tire_${side}_${idx}`, wheelTireGeo, matWheelTire)
            );
            chassisPivot.add(rWheel);
            makeStrutBetween(`torsion_arm_${side}_${idx}`, [sgn * (L.hullW * 0.46), L.trackCenterY + 0.04 * S, zPos + 0.06 * S], [sgn * L.trackCenterX, L.trackCenterY - 0.02 * S, zPos], 0.045 * S, matMetal, { parent: chassisPivot });
        });
    }
    wheelHubGeo.dispose();
    wheelTireGeo.dispose();

    // Optional reactive side armor skirts + ERA bricks (structure knob)
    if (L.hasSideSkirts) {
        const skirtPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.36 * S, 0.72 * S, 0.012 * S, 2, 2.5));
        const eraBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.14 * S, 0.24 * S, 0.008 * S, 1, 2.4));
        const skirtZs = [1.14 * S, 0.38 * S, -0.38 * S, -1.14 * S];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            skirtZs.forEach((zPos, idx) => {
                const skirt = makeMesh(`side_skirt_${tag}_${idx}`, skirtPanelGeo, matArmor);
                skirt.position.set(sgn * (L.trackCenterX + L.beltW * 0.5 + 0.06 * S), 0.64 * S, zPos);
                chassisPivot.add(skirt);
                if (idx < 3) {
                    const era = makeMesh(`era_block_${tag}_${idx}`, eraBrickGeo, matTrim);
                    era.position.set(sgn * (L.trackCenterX + L.beltW * 0.5 + 0.105 * S), 0.71 * S, zPos);
                    chassisPivot.add(era);
                }
            });
        }
        skirtPanelGeo.dispose();
        eraBrickGeo.dispose();
    }

    // ---- 3. Articulated Turret Assembly (turret_pivot -> barrel_pitch_pivot -> recoil_pivot) ----
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Turret slew ring collar
    const ringGeo = makeLatheProfile([
        [0, 0], [0.68 * S, 0], [0.70 * S, 0.06 * S], [0.66 * S, 0.08 * S], [0, 0.08 * S]
    ], 18);
    const turretRing = makeMesh('turret_slew_ring', ringGeo, matMetal);
    turretPivot.add(turretRing);
    ringGeo.dispose();

    // Sculpted hexagonal sloped turret hull (makeBeveledExtrude on Y)
    const turretPts = [
        [0.44 * S, 0.84 * S],
        [0.78 * S, 0.24 * S],
        [0.68 * S, -0.78 * S],
        [-0.68 * S, -0.78 * S],
        [-0.78 * S, 0.24 * S],
        [-0.44 * S, 0.84 * S]
    ];
    const turretBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretPts, L.turretH, 0.055 * S, {
        axis: 'y', cornerRadius: 0.07 * S, bevelSegments: 2
    }));
    const turretBody = markNamedPart(makeMesh('turret_main_armor', turretBodyGeo, matArmor));
    turretBody.position.set(0, 0.05 * S + L.turretH * 0.5, 0);
    turretPivot.add(turretBody);
    turretBodyGeo.dispose();

    // Top turret roof plate & composite cheek add-on armor
    const turretRoof = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.06 * S, 1.24 * S, 0.018 * S, 2, 2.4)), matArmor);
    turretRoof.position.set(0, 0.05 * S + L.turretH + 0.018 * S, -0.04 * S);
    turretPivot.add(turretRoof);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.36 * S, 0.68 * S, 0.02 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_armor_${tag}`, cheekGeo, matTrim);
        cheek.position.set(sgn * 0.62 * S, 0.32 * S, 0.44 * S);
        cheek.rotation.y = sgn * -0.46;
        turretPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Turret decals (side chevrons + top tactical star)
    mountSurfaceDecal('turret_insignia_l', turretBody, decalSide, [0.56 * S, 0.28 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.14 * S, 0] });
    mountSurfaceDecal('turret_insignia_r', turretBody, decalSide, [0.56 * S, 0.28 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.14 * S, 0] });
    mountSurfaceDecal('turret_star_top', turretRoof, decalStar, [0.46 * S, 0.46 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.16 * S] });

    // Hero Asymmetry on Turret Roof: Commander Cupola (+X) + Gunner Thermal Optics (-X) + Whip Antenna (-X rear)
    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.27 * S, 0.14 * S], [0.23 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const cupola = markNamedPart(makeMesh('commander_cupola', cupolaGeo, matArmor));
    cupola.position.set(0.32 * S, 0.05 * S + L.turretH + 0.03 * S, -0.14 * S);
    turretPivot.add(cupola);
    cupolaGeo.dispose();

    const hatchLid = makeMesh('commander_hatch_lid', makeRoundedBox(0.36 * S, 0.05 * S, 0.36 * S, 0.016 * S, 2, 2.6), matTrim);
    hatchLid.position.set(0.32 * S, 0.05 * S + L.turretH + 0.215 * S, -0.14 * S);
    turretPivot.add(hatchLid);

    // Gunner thermal optics pod on right-front (-X)
    const opticsPod = makeMesh('gunner_optics_pod', makeRecessedPanel(0.26 * S, 0.20 * S, 0.28 * S, 0.028 * S, 0.042 * S, 0.008 * S), matTrim);
    opticsPod.position.set(-0.34 * S, 0.05 * S + L.turretH + 0.11 * S, 0.24 * S);
    const opticsLens = makeMesh('gunner_optics_lens', makeRoundedBox(0.18 * S, 0.11 * S, 0.025 * S, 0.008 * S, 1, 2.6), matGlass, false);
    opticsLens.position.set(-0.34 * S, 0.05 * S + L.turretH + 0.11 * S, 0.37 * S);
    const opticsGlow = makeMesh('gunner_optics_sensor', makeRoundedBox(0.12 * S, 0.05 * S, 0.02 * S, 0.006 * S, 1, 2.6), matLight, false);
    opticsGlow.position.set(-0.34 * S, 0.05 * S + L.turretH + 0.11 * S, 0.355 * S);
    turretPivot.add(opticsPod, opticsLens, opticsGlow);

    // Radio antenna on turret rear-right (rotates WITH turret -> zero sweep collision!)
    const antBase = makeMesh('radio_antenna_base', makeRoundedBox(0.09 * S, 0.10 * S, 0.09 * S, 0.012 * S, 1, 2.4), matMetal);
    antBase.position.set(-0.46 * S, 0.05 * S + L.turretH + 0.07 * S, -0.58 * S);
    const antMastGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.012 * S, 0.92 * S], [0.008 * S, 1.02 * S], [0, 1.02 * S]
    ], 8);
    const antMast = makeMesh('radio_whip_antenna', antMastGeo, matMetal);
    antMast.position.set(-0.46 * S, 0.05 * S + L.turretH + 0.11 * S, -0.58 * S);
    turretPivot.add(antBase, antMast);
    antMastGeo.dispose();

    // Rear Turret Bustle Rack + Stowage (rolled tarp + fuel jerrycan)
    const bustleFrame = makeMesh('turret_bustle_rack', makeRecessedPanel(1.12 * S, 0.26 * S, 0.36 * S, 0.045 * S, 0.18 * S, 0.012 * S, { upAxis: '+y' }), matMetal);
    bustleFrame.position.set(0, 0.36 * S, -0.94 * S);
    const jerryCan = makeMesh('bustle_jerrycan', makeRoundedBox(0.24 * S, 0.28 * S, 0.18 * S, 0.02 * S, 2, 2.4), matBrass);
    jerryCan.position.set(0.32 * S, 0.42 * S, -0.94 * S);
    const tarpGeo = makeLatheProfile([
        [0, -0.32 * S], [0.11 * S, -0.32 * S], [0.125 * S, -0.22 * S],
        [0.12 * S, 0.22 * S], [0.11 * S, 0.32 * S], [0, 0.32 * S]
    ], 10);
    tarpGeo.rotateZ(Math.PI * 0.5);
    const tarpRoll = makeMesh('bustle_tarp_roll', tarpGeo, matTarp);
    tarpRoll.position.set(-0.18 * S, 0.44 * S, -0.94 * S);
    turretPivot.add(bustleFrame, jerryCan, tarpRoll);
    tarpGeo.dispose();

    // Optional Commander Pintle MG & Smoke Dischargers (structure knob)
    if (L.hasCommanderMG) {
        const pintlePost = makeMesh('commander_mg_pintle', makeRoundedBox(0.05 * S, 0.18 * S, 0.05 * S, 0.008 * S, 1, 2.4), matMetal);
        pintlePost.position.set(0.32 * S, 0.05 * S + L.turretH + 0.30 * S, -0.02 * S);
        const mgReceiver = makeMesh('commander_mg_receiver', makeRoundedBox(0.11 * S, 0.12 * S, 0.40 * S, 0.014 * S, 2, 2.4), matMetal);
        mgReceiver.position.set(0.32 * S, 0.05 * S + L.turretH + 0.39 * S, 0.06 * S);
        const mgAmmo = makeMesh('commander_mg_ammo_box', makeRoundedBox(0.10 * S, 0.14 * S, 0.16 * S, 0.012 * S, 1, 2.4), matTrim);
        mgAmmo.position.set(0.42 * S, 0.05 * S + L.turretH + 0.36 * S, 0.05 * S);
        const mgBarrelGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.022 * S, 0.44 * S], [0.032 * S, 0.48 * S], [0, 0.48 * S]
        ], 8);
        mgBarrelGeo.rotateX(Math.PI * 0.5);
        const mgBarrel = makeMesh('commander_mg_barrel', mgBarrelGeo, matMetal);
        mgBarrel.position.set(0.32 * S, 0.05 * S + L.turretH + 0.40 * S, 0.25 * S);
        turretPivot.add(pintlePost, mgReceiver, mgAmmo, mgBarrel);
        mgBarrelGeo.dispose();

        // Twin 3-tube smoke grenade discharger banks on turret cheeks
        const smokeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.16 * S], [0, 0.16 * S]], 8);
        smokeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < 3; i++) {
                const tube = makeMesh(`smoke_launcher_${tag}_${i}`, smokeGeo, matMetal);
                tube.position.set(sgn * (0.72 * S + i * 0.02 * S), 0.44 * S + i * 0.03 * S, 0.32 * S + i * 0.08 * S);
                tube.rotation.set(-0.42, sgn * 0.32, 0);
                turretPivot.add(tube);
            }
        }
        smokeGeo.dispose();
    }

    // ---- 4. Barrel Pitch & Prismatic Recoil Cannon ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-22, 8] }
    }));

    const mantlet = makeMesh('gun_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.34 * S, 0.26 * S, 0.04 * S, 2, 2.3)), matTrim);
    mantlet.position.set(0, 0, 0.02 * S);
    const coaxBarrelGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.28 * S], [0, 0.28 * S]], 8);
    coaxBarrelGeo.rotateX(Math.PI * 0.5);
    const coaxMg = makeMesh('coaxial_mg_barrel', coaxBarrelGeo, matMetal);
    coaxMg.position.set(-0.18 * S, 0.02 * S, 0.12 * S);
    barrelPitchPivot.add(mantlet, coaxMg);
    coaxBarrelGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    // Multi-stage cannon barrel with thermal sleeve, bore evacuator & muzzle brake
    const bl = L.barrelLength;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelBase * 1.25, 0],
        [L.rBarrelBase * 1.25, bl * 0.18],
        [L.rBarrelBase * 0.92, bl * 0.20],
        [L.rBarrelBase * 0.86, bl * 0.42],
        [L.rBarrelBase * 1.18, bl * 0.45],
        [L.rBarrelBase * 1.18, bl * 0.62],
        [L.rBarrelTip * 1.08, bl * 0.65],
        [L.rBarrelTip, bl * 0.88],
        [L.rBarrelTip * 1.48, bl * 0.90],
        [L.rBarrelTip * 1.48, bl],
        [L.rBarrelTip * 0.72, bl],
        [0, bl * 0.97]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const cannonMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matMetal));
    recoilOffset.add(cannonMesh);
    barrelGeo.dispose();

    // Slotted muzzle brake baffles
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelTip * 3.1, L.rBarrelTip * 2.2, bl * 0.11, 0.012 * S, 1, 2.4));
    const muzzleBrake = makeMesh('muzzle_brake_baffle', baffleGeo, matTrim);
    muzzleBrake.position.set(0, 0, bl * 0.94);
    recoilOffset.add(muzzleBrake);
    baffleGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.hullDeckY - 0.18 * S, 0.92 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.barrelLength + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.32 * S, 0.05 * S + L.turretH + 0.24 * S, -0.02 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretPivot, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}