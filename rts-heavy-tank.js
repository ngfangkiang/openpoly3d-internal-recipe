// Asset: rts_heavy_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Heavy Armored Main Battle Tank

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
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'openable_hatch', 'tracked_locomotion'],
    sceneTags: ['tank', 'rts', 'military', 'heavy_armor', 'tracked', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'desert_sandstorm', 'arctic_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.64, min: 4.2, max: 5.2, step: 0.22 },
        armorPackage: { type: 'select', group: 'structure', default: 'reactive_era', options: ['standard', 'reactive_era', 'siege_pod'] },
        hatchOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard ERA', values: { colorway: 'olive_vanguard', accentColor: '', hullLength: 4.64, armorPackage: 'reactive_era', hatchOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Standard', values: { colorway: 'desert_sandstorm', accentColor: '', hullLength: 4.2, armorPackage: 'standard', hatchOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Siege Command', values: { colorway: 'olive_vanguard', accentColor: '', hullLength: 5.2, armorPackage: 'siege_pod', hatchOpen: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Obsidian', values: { colorway: 'arctic_obsidian', accentColor: '#00E5FF', hullLength: 4.64, armorPackage: 'siege_pod', hatchOpen: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sandstorm Recon', values: { colorway: 'desert_sandstorm', accentColor: '#FF9E2C', hullLength: 4.86, armorPackage: 'standard', hatchOpen: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_armored_apc', 'rts_mobile_artillery', 'rts_radar_command_post', 'rts_anti_air_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        buildTrackAssembly, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'desert_sandstorm', 'arctic_obsidian'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.2, 5.2, 4.64);
    const armorPackage = pick(options.armorPackage, ['standard', 'reactive_era', 'siege_pod'], 'reactive_era');
    const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, armorPackage, hatchOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_vanguard: { armor: '#4F5D46', armorAlt: '#3C4735', trim: '#292E2B', steel: '#6C757D', brass: '#C89B42', light: '#FF9E2C', decalBg: '#3D4836', decalInk: '#F2E5C6' },
        desert_sandstorm: { armor: '#B89B72', armorAlt: '#947A56', trim: '#3A342E', steel: '#72767A', brass: '#D4A24C', light: '#FF9E2C', decalBg: '#8A714E', decalInk: '#FFF5E1' },
        arctic_obsidian: { armor: '#45505E', armorAlt: '#2E3640', trim: '#1E232A', steel: '#8A95A3', brass: '#9AB0C4', light: '#00E5FF', decalBg: '#2A323C', decalInk: '#E3F2FD' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const lightHex = resolveHex(accentColor, pal.light);
    const hasEra = armorPackage === 'reactive_era' || armorPackage === 'siege_pod';
    const hasSiegePod = armorPackage === 'siege_pod';

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullInnerW: 1.62 * S,
        hullTopW: 2.74 * S,
        hullBotY: 0.34 * S,
        hullDeckY: 1.18 * S,
        trackHalfX: 1.12 * S,
        trackW: 0.54 * S,
        trackThick: 0.065 * S,
        rWheel: 0.31 * S,
        wheelY: 0.375 * S,
        zTrackFront: hullLength * 0.36 * S,
        zTrackRear: -hullLength * 0.36 * S,
        sponsonBotY: 0.78 * S,
        sponsonH: 0.36 * S,
        turretBaseY: 1.18 * S,
        turretZ: 0.08 * S,
        turretH: 0.74 * S,
        turretLen: 2.26 * S,
        turretHalfW: 1.02 * S,
        mantletLocalY: 0.39 * S,
        mantletLocalZ: 1.14 * S,
        barrelLen: 2.72 * S,
        rBarrelBase: 0.115 * S,
        rBarrelTip: 0.074 * S,
        rCupola: 0.32 * S,
        recoilStroke: 0.34 * S
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.16, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'primary_surface', {
        color: pal.armorAlt, roughness: 0.54, metalness: 0.14, hdrMetalness: 0.24,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#2B3036', roughness: 0.66, metalness: 0.42, microKind: 'metal', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'secondary_trim', {
        color: '#1C2024', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelRubber = makeMat('mat_tank_wheel_rubber', 'secondary_trim', {
        color: '#1F2328', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', {
        color: pal.armorAlt, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matOptic = makeMat('mat_tank_optic', 'glass_clear', {
        color: '#66C2E8', roughness: 0.10, metalness: 0.24, transparent: true, opacity: 0.64,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matDecalSide = makeCanvasDecal('mat_tank_decal_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(18, 28, w - 36, h - 56);
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 36, w - 52, h - 72);
        ctx.fillStyle = pal.decalInk;
        ctx.beginPath();
        ctx.moveTo(74, h * 0.72);
        ctx.lineTo(138, h * 0.28);
        ctx.lineTo(202, h * 0.72);
        ctx.lineTo(170, h * 0.72);
        ctx.lineTo(138, h * 0.48);
        ctx.lineTo(106, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', 236, h * 0.52, 230);
    }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08, transparent: true });

    const matDecalRoof = makeCanvasDecal('mat_tank_decal_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.decalInk;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const aOuter = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            const aInner = aOuter + Math.PI / 5;
            const rO = w * 0.28;
            const rI = w * 0.12;
            const xO = w * 0.5 + Math.cos(aOuter) * rO;
            const yO = h * 0.5 + Math.sin(aOuter) * rO;
            const xI = w * 0.5 + Math.cos(aInner) * rI;
            const yI = h * 0.5 + Math.sin(aInner) * rI;
            if (i === 0) ctx.moveTo(xO, yO); else ctx.lineTo(xO, yO);
            ctx.lineTo(xI, yI);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.08, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_wheel_rim) matByName.mat_tank_wheel_rim.color.set(p.armorAlt);
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tank_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_tank_headlight, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullPts = [
        [-L.hullHalfL + 0.14 * S, L.hullBotY + 0.16 * S],
        [-L.hullHalfL + 0.42 * S, L.hullBotY],
        [L.hullHalfL - 0.52 * S, L.hullBotY],
        [L.hullHalfL, L.hullBotY + 0.34 * S],
        [L.hullHalfL - 0.16 * S, L.hullDeckY - 0.12 * S],
        [L.hullHalfL - 0.72 * S, L.hullDeckY],
        [-L.hullHalfL + 0.12 * S, L.hullDeckY],
        [-L.hullHalfL, L.hullDeckY - 0.18 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, L.hullInnerW, 0.036 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2
    }));
    const hullMesh = markNamedPart(makeMesh('tank_hull_core', hullGeo, matArmor));
    chassisPivot.add(hullMesh);

    const upperGlacisPlate = makeMesh('front_glacis_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullInnerW * 0.90, 0.08 * S, 0.68 * S, 0.016 * S, 2, 2.4)), matArmorAlt);
    upperGlacisPlate.position.set(0, L.hullDeckY - 0.11 * S, L.hullHalfL - 0.46 * S);
    upperGlacisPlate.rotation.x = 0.24;
    chassisPivot.add(upperGlacisPlate);

    const driverHood = makeMesh('driver_periscope_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.38 * S, 0.025 * S, 2, 2.4)), matArmorAlt);
    driverHood.position.set(0, L.hullDeckY + 0.06 * S, L.hullHalfL - 0.88 * S);
    const driverVisor = makeMesh('driver_periscope_glass', makeRoundedBox(0.38 * S, 0.065 * S, 0.04 * S, 0.008 * S, 1, 2.6), matOptic, false);
    driverVisor.position.set(0, L.hullDeckY + 0.075 * S, L.hullHalfL - 0.69 * S);
    chassisPivot.add(driverHood, driverVisor);

    const engineGrille = makeMesh('rear_engine_grille', makeRecessedPanel(L.hullInnerW * 0.84, 0.10 * S, 1.06 * S, 0.055 * S, 0.045 * S, 0.010 * S, { upAxis: '+y' }), matTrim);
    engineGrille.position.set(0, L.hullDeckY + 0.015 * S, -L.hullHalfL + 0.72 * S);
    chassisPivot.add(engineGrille);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`engine_louver_${i + 1}`, makeRoundedBox(L.hullInnerW * 0.72, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.4), matSteel);
        louver.position.set(0, L.hullDeckY + 0.028 * S, -L.hullHalfL + 0.36 * S + i * 0.24 * S);
        louver.rotation.x = -0.18;
        chassisPivot.add(louver);
    }

    const sponsonMeshes = [];
    const sponsonW = (L.hullTopW - L.hullInnerW) * 0.5 + 0.08 * S;
    const sponsonX = L.hullInnerW * 0.5 + sponsonW * 0.5 - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = markNamedPart(makeMesh(`hull_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sponsonW, L.sponsonH, L.hullL * 0.92, 0.032 * S, 2, 2.4)), matArmor));
        sponson.position.set(sgn * sponsonX, L.sponsonBotY + L.sponsonH * 0.5, 0);
        chassisPivot.add(sponson);
        sponsonMeshes.push(sponson);

        const frontFender = makeMesh(`front_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sponsonW * 0.94, 0.09 * S, 0.36 * S, 0.018 * S, 2, 2.4)), matTrim);
        frontFender.position.set(sgn * sponsonX, L.sponsonBotY + 0.14 * S, L.hullHalfL - 0.08 * S);
        frontFender.rotation.x = 0.42;
        const rearFender = makeMesh(`rear_fender_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(sponsonW * 0.94, 0.09 * S, 0.32 * S, 0.018 * S, 2, 2.4)), matTrim);
        rearFender.position.set(sgn * sponsonX, L.sponsonBotY + 0.12 * S, -L.hullHalfL + 0.08 * S);
        rearFender.rotation.x = -0.36;

        const hlBezel = makeMesh(`headlight_guard_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.12 * S, 0.022 * S, 0.045 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * (L.trackHalfX - 0.04 * S), L.hullDeckY - 0.04 * S, L.hullHalfL - 0.24 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.095 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * (L.trackHalfX - 0.04 * S), L.hullDeckY - 0.04 * S, L.hullHalfL - 0.175 * S);

        const tlBezel = makeMesh(`taillight_guard_${tag}`, makeRecessedPanel(0.20 * S, 0.12 * S, 0.08 * S, 0.018 * S, 0.035 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.trackHalfX - 0.06 * S), L.hullDeckY - 0.14 * S, -L.hullHalfL + 0.16 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.025 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.trackHalfX - 0.06 * S), L.hullDeckY - 0.14 * S, -L.hullHalfL + 0.115 * S);

        const muffler = makeMesh(`exhaust_muffler_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.18 * S, 0.62 * S, 0.024 * S, 2, 2.4)), matSteel);
        muffler.position.set(sgn * (L.hullInnerW * 0.36), L.hullDeckY - 0.16 * S, -L.hullHalfL - 0.02 * S);
        const towHook = makeMesh(`tow_shackle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matSteel);
        towHook.position.set(sgn * 0.56 * S, L.hullBotY + 0.24 * S, L.hullHalfL - 0.02 * S);

        chassisPivot.add(frontFender, rearFender, hlBezel, hlLens, tlBezel, tlLens, muffler, towHook);
    }

    const pioneerBox = makeMesh('sponson_tool_crate_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.72 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
    pioneerBox.position.set(L.trackHalfX + 0.04 * S, L.sponsonBotY + L.sponsonH + 0.07 * S, -0.35 * S);
    const shovelHandle = makeStrutBetween('pioneer_shovel_handle', [L.trackHalfX + 0.14 * S, L.sponsonBotY + L.sponsonH + 0.08 * S, 0.25 * S], [L.trackHalfX + 0.14 * S, L.sponsonBotY + L.sponsonH + 0.08 * S, 1.05 * S], 0.022 * S, matBrass, { parent: chassisPivot });
    const shovelBlade = makeMesh('pioneer_shovel_blade', makeRoundedBox(0.14 * S, 0.03 * S, 0.22 * S, 0.008 * S, 1, 2.4), matSteel);
    shovelBlade.position.set(L.trackHalfX + 0.14 * S, L.sponsonBotY + L.sponsonH + 0.08 * S, 1.12 * S);
    chassisPivot.add(pioneerBox, shovelHandle, shovelBlade);

    if (hasEra) {
        const eraCount = 5;
        const eraSpan = L.hullL * 0.72;
        const eraStep = eraSpan / eraCount;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < eraCount; i++) {
                const zEra = -eraSpan * 0.5 + eraStep * (i + 0.5);
                const eraBrick = makeMesh(`era_skirt_${tag}_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, eraStep * 0.88, 0.018 * S, 2, 2.4)), i % 2 === 0 ? matArmorAlt : matArmor);
                eraBrick.position.set(sgn * (L.hullTopW * 0.5 + 0.035 * S), L.sponsonBotY + 0.02 * S, zEra);
                chassisPivot.add(eraBrick);
            }
        }
        for (let i = -1; i <= 1; i++) {
            const glacisEra = makeMesh(`glacis_era_${i + 2}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.095 * S, 0.28 * S, 0.014 * S, 2, 2.4)), matArmor);
            glacisEra.position.set(i * 0.42 * S, L.hullDeckY - 0.07 * S, L.hullHalfL - 0.36 * S);
            glacisEra.rotation.x = 0.24;
            chassisPivot.add(glacisEra);
        }
    }

    if (hasSiegePod) {
        const drumGeo = makeLatheProfile([
            [0, -0.34 * S], [0.19 * S, -0.34 * S], [0.21 * S, -0.28 * S],
            [0.21 * S, 0.28 * S], [0.19 * S, 0.34 * S], [0, 0.34 * S]
        ], 14);
        drumGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const drum = makeMesh(`rear_fuel_drum_${tag}`, drumGeo, matArmorAlt);
            drum.position.set(sgn * 0.48 * S, L.hullDeckY - 0.16 * S, -L.hullHalfL - 0.24 * S);
            chassisPivot.add(drum);
            makeStrutBetween(`fuel_drum_mount_${tag}`, [sgn * 0.48 * S, L.hullDeckY - 0.16 * S, -L.hullHalfL + 0.08 * S], [sgn * 0.48 * S, L.hullDeckY - 0.16 * S, -L.hullHalfL - 0.24 * S], 0.035 * S, matSteel, { parent: chassisPivot });
        }
        drumGeo.dispose();

        const dozerPts = [[0, 0], [0.14 * S, 0.04 * S], [0.22 * S, 0.28 * S], [0.16 * S, 0.52 * S], [0.02 * S, 0.50 * S], [0.08 * S, 0.26 * S]];
        const dozerBlade = makeMesh('siege_dozer_blade', bakeConvexEdgeHighlight(makeBeveledExtrude(dozerPts, L.hullTopW * 0.94, 0.018 * S, { axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 2 })), matSteel);
        dozerBlade.position.set(0, L.hullBotY - 0.08 * S, L.hullHalfL + 0.22 * S);
        chassisPivot.add(dozerBlade);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`dozer_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.72 * S, L.hullBotY + 0.14 * S, L.hullHalfL - 0.22 * S], [sgn * 0.78 * S, L.hullBotY + 0.12 * S, L.hullHalfL + 0.26 * S], 0.055 * S, matTrim, { parent: chassisPivot });
        }
    }

    const wheelOuterGeo = makeLatheProfile([
        [0, -L.trackW * 0.44], [L.rWheel, -L.trackW * 0.44], [L.rWheel, L.trackW * 0.44], [0, L.trackW * 0.44]
    ], 16);
    wheelOuterGeo.rotateZ(Math.PI * 0.5);
    const wheelHubGeo = makeLatheProfile([
        [0, -L.trackW * 0.49], [L.rWheel * 0.66, -L.trackW * 0.49], [L.rWheel * 0.72, -L.trackW * 0.34],
        [L.rWheel * 0.72, L.trackW * 0.34], [L.rWheel * 0.66, L.trackW * 0.49], [0, L.trackW * 0.49]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const trackWheelZs = [
        L.zTrackFront,
        L.zTrackFront * 0.5,
        0,
        L.zTrackRear * 0.5,
        L.zTrackRear
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackAsm = buildTrackAssembly(`track_${side}`, chassisPivot, L.zTrackFront, L.zTrackRear, L.wheelY, L.rWheel, L.trackW, L.trackThick, 14, matTrackBelt, matTrackPad);
        trackAsm.position.x = sgn * L.trackHalfX;

        for (let idx = 0; idx < trackWheelZs.length; idx++) {
            const zW = trackWheelZs[idx];
            const isCorner = idx === 0 || idx === trackWheelZs.length - 1;
            const pivotName = idx === 0 ? `wheel_f${side}_pivot` : (idx === trackWheelZs.length - 1 ? `wheel_r${side}_pivot` : null);
            const host = isCorner
                ? mountPivotAtLocal(pivotName, chassisPivot, [sgn * L.trackHalfX, L.wheelY, zW], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } })
                : makeGroup(`road_wheel_${side}_${idx}`);
            if (!isCorner) {
                host.position.set(sgn * L.trackHalfX, L.wheelY, zW);
                chassisPivot.add(host);
            }
            host.add(makeMesh(`road_tire_${side}_${idx}`, wheelOuterGeo, matWheelRubber));
            host.add(makeMesh(`road_hub_${side}_${idx}`, wheelHubGeo, matWheelRim));
            makeStrutBetween(`torsion_axle_${side}_${idx}`, [sgn * (L.hullInnerW * 0.44), L.wheelY + 0.04 * S, zW], [sgn * L.trackHalfX, L.wheelY, zW], 0.052 * S, matTrim, { parent: chassisPivot });
        }
    }
    wheelOuterGeo.dispose();
    wheelHubGeo.dispose();

    const turretRing = makeMesh('turret_slew_ring', makeLatheProfile([
        [0, 0], [0.92 * S, 0], [0.92 * S, 0.12 * S], [0.86 * S, 0.14 * S], [0, 0.14 * S]
    ], 20), matTrim);
    turretRing.position.set(0, L.turretBaseY - 0.04 * S, L.turretZ);
    chassisPivot.add(turretRing);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY + 0.06 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretSection = [
        [-0.86, -0.50], [0.86, -0.50], [1.00, -0.14],
        [0.80, 0.50], [-0.80, 0.50], [-1.00, -0.14]
    ];
    const turretPath = [
        [0, L.turretH * 0.5, -L.turretLen * 0.54],
        [0, L.turretH * 0.5, -L.turretLen * 0.12],
        [0, L.turretH * 0.5, L.turretLen * 0.24],
        [0, L.turretH * 0.5, L.turretLen * 0.50]
    ];
    const turretStations = [
        { t: 0.0, profile: turretSection, scaleX: L.turretHalfW * 0.78, scaleY: L.turretH * 0.90 },
        { t: 0.36, profile: turretSection, scaleX: L.turretHalfW, scaleY: L.turretH },
        { t: 0.72, profile: turretSection, scaleX: L.turretHalfW * 0.94, scaleY: L.turretH * 0.96 },
        { t: 1.0, profile: turretSection, scaleX: L.turretHalfW * 0.58, scaleY: L.turretH * 0.78 }
    ];
    const turretMain = markNamedPart(makeMesh('turret_main_shell', bakeConvexEdgeHighlight(makeLoftSurface(turretPath, turretStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    })), matArmor));
    turretPivot.add(turretMain);

    const turretRoofCap = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.turretHalfW * 1.34, 0.07 * S, L.turretLen * 0.72, 0.018 * S, 2, 2.4)), matArmorAlt);
    turretRoofCap.position.set(0, L.turretH + 0.015 * S, -0.06 * S);
    turretPivot.add(turretRoofCap);

    const cheekDecalL = makeMesh('turret_cheek_plate_l', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.42 * S, 0.96 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
    cheekDecalL.position.set(L.turretHalfW * 0.95, L.turretH * 0.48, -0.08 * S);
    const cheekDecalR = makeMesh('turret_cheek_plate_r', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.42 * S, 0.96 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
    cheekDecalR.position.set(-L.turretHalfW * 0.95, L.turretH * 0.48, -0.08 * S);
    turretPivot.add(cheekDecalL, cheekDecalR);

    mountSurfaceDecal('decal_turret_l', cheekDecalL, matDecalSide, [0.74 * S, 0.34 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: turretPivot });
    mountSurfaceDecal('decal_turret_r', cheekDecalR, matDecalSide, [0.74 * S, 0.34 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: turretPivot });
    mountSurfaceDecal('decal_turret_roof', turretRoofCap, matDecalRoof, [0.46 * S, 0.46 * S], { face: '+y', shape: 'circle', offsetUV: [-0.28 * S, 0.24 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: turretPivot });

    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(1.24 * S, 0.34 * S, 0.44 * S, 0.045 * S, 0.14 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    bustleRack.position.set(0, L.turretH * 0.54, -L.turretLen * 0.58 - 0.14 * S);
    const bustleCrate = makeMesh('turret_bustle_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.26 * S, 0.30 * S, 0.02 * S, 2, 2.4)), matArmorAlt);
    bustleCrate.position.set(-0.12 * S, L.turretH * 0.62, -L.turretLen * 0.58 - 0.14 * S);
    turretPivot.add(bustleRack, bustleCrate);

    const cupolaBase = makeMesh('commander_cupola_ring', makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola * 0.96, 0.15 * S], [L.rCupola * 0.84, 0.17 * S], [0, 0.17 * S]
    ], 16), matArmorAlt);
    cupolaBase.position.set(0.36 * S, L.turretH + 0.02 * S, -0.18 * S);
    turretPivot.add(cupolaBase);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.36 * S, L.turretH + 0.18 * S, -0.18 * S - L.rCupola * 0.86], {
        role: 'hatch_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-hatchOpen * 1.45, 0, 0] });
    const hatchLid = makeMesh('commander_hatch_lid', makeLatheProfile([
        [0, 0], [L.rCupola * 0.90, 0], [L.rCupola * 0.82, 0.065 * S], [0, 0.065 * S]
    ], 16), matArmor);
    hatchLid.position.set(0, 0, L.rCupola * 0.86);
    const hatchHandle = makeMesh('commander_hatch_handle', makeRoundedBox(0.16 * S, 0.04 * S, 0.05 * S, 0.008 * S, 1, 2.4), matSteel);
    hatchHandle.position.set(0, 0.075 * S, L.rCupola * 1.32);
    hatchOffset.add(hatchLid, hatchHandle);

    const gunnerOptic = makeMesh('gunner_sight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.34 * S, 0.022 * S, 2, 2.4)), matTrim);
    gunnerOptic.position.set(-0.42 * S, L.turretH + 0.12 * S, 0.34 * S);
    const gunnerLens = makeMesh('gunner_sight_lens', makeRoundedBox(0.20 * S, 0.12 * S, 0.04 * S, 0.008 * S, 1, 2.6), matOptic, false);
    gunnerLens.position.set(-0.42 * S, L.turretH + 0.13 * S, 0.51 * S);
    const laserDot = makeMesh('gunner_laser_emitter', makeRoundedBox(0.055 * S, 0.055 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
    laserDot.position.set(-0.34 * S, L.turretH + 0.14 * S, 0.52 * S);
    turretPivot.add(gunnerOptic, gunnerLens, laserDot);

    const antennaBase = makeMesh('radio_antenna_base', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.045 * S, 0.12 * S], [0, 0.12 * S]], 10), matTrim);
    antennaBase.position.set(0.62 * S, L.turretH + 0.02 * S, -0.82 * S);
    const antennaMast = makeMesh('radio_antenna_whip', makeTaperedTube([[0, 0, 0], [0.03 * S, 0.55 * S, -0.08 * S], [0.06 * S, 1.12 * S, -0.22 * S]], [0.018 * S, 0.012 * S, 0.006 * S], 10, 6), matSteel);
    antennaMast.position.set(0.62 * S, L.turretH + 0.11 * S, -0.82 * S);
    turretPivot.add(antennaBase, antennaMast);

    if (hasEra) {
        const smokeGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.22 * S], [0.032 * S, 0.22 * S], [0, 0.18 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let k = 0; k < 3; k++) {
                const tube = makeMesh(`smoke_launcher_${tag}_${k + 1}`, smokeGeo, matSteel);
                tube.position.set(sgn * (L.turretHalfW * 0.88), L.turretH * 0.58 + k * 0.04 * S, 0.54 * S - k * 0.10 * S);
                tube.rotation.set(0.68, sgn * 0.34, 0);
                turretPivot.add(tube);
            }
        }
        smokeGeo.dispose();
    }

    if (hasSiegePod) {
        const podMount = makeStrutBetween('atgm_pod_arm', [-L.turretHalfW * 0.88, L.turretH * 0.56, -0.18 * S], [-L.turretHalfW * 1.24, L.turretH * 0.64, -0.18 * S], 0.06 * S, matSteel, { parent: turretPivot });
        const podBox = markNamedPart(makeMesh('atgm_missile_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 1.12 * S, 0.03 * S, 2, 2.4)), matArmorAlt));
        podBox.position.set(-L.turretHalfW * 1.28, L.turretH * 0.66, -0.12 * S);
        turretPivot.add(podMount, podBox);
        const noseGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.078 * S, 0.08 * S], [0, 0.18 * S]], 10);
        noseGeo.rotateX(Math.PI * 0.5);
        for (let m = 0; m < 2; m++) {
            const cone = makeMesh(`atgm_warhead_${m + 1}`, noseGeo, matBrass);
            cone.position.set(-L.turretHalfW * 1.28 + (m === 0 ? -0.10 * S : 0.10 * S), L.turretH * 0.66, 0.44 * S);
            turretPivot.add(cone);
        }
        noseGeo.dispose();
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 8] }
    }));
    const mantlet = markNamedPart(makeMesh('gun_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.44 * S, 0.40 * S, 0.045 * S, 2, 2.3)), matArmorAlt));
    mantlet.position.set(0, 0, 0.02 * S);
    const coaxMg = makeMesh('coax_mg_barrel', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.42 * S], [0, 0.42 * S]], 8), matSteel);
    coaxMg.rotation.x = Math.PI * 0.5;
    coaxMg.position.set(0.24 * S, 0.04 * S, 0.14 * S);
    barrelPitchPivot.add(mantlet, coaxMg);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0.08 * S],
        [L.rBarrelBase * 1.24, 0.08 * S],
        [L.rBarrelBase * 1.24, 0.56 * S],
        [L.rBarrelBase, 0.62 * S],
        [L.rBarrelBase * 0.92, 1.18 * S],
        [L.rBarrelBase * 1.32, 1.24 * S],
        [L.rBarrelBase * 1.32, 1.72 * S],
        [L.rBarrelTip * 1.12, 1.78 * S],
        [L.rBarrelTip, L.barrelLen - 0.24 * S],
        [0, L.barrelLen - 0.24 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matSteel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBarrelTip * 2.9, L.rBarrelTip * 2.5, 0.34 * S, 0.024 * S, 2, 2.4));
    const muzzleBrake = makeMesh('cannon_muzzle_brake', brakeGeo, matTrim);
    muzzleBrake.position.set(0, 0, L.barrelLen - 0.14 * S);
    const boreRing = makeMesh('cannon_bore_cap', makeLatheProfile([[0, 0], [L.rBarrelTip * 0.85, 0], [L.rBarrelTip * 0.85, 0.06 * S], [0, 0.06 * S]], 12), matTrim);
    boreRing.rotation.x = Math.PI * 0.5;
    boreRing.position.set(0, 0, L.barrelLen + 0.01 * S);
    recoilPivot.add(muzzleBrake, boreRing);

    addSocket('driver_seat', chassisPivot, [0, L.hullBotY + 0.38 * S, L.hullHalfL * 0.38], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.08 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [0.36 * S, L.turretH + 0.18 * S, 0.14 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider([hullMesh, ...sponsonMeshes], { name: 'col_tank_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretMain, { name: 'col_tank_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider([barrelMesh, muzzleBrake], { name: 'col_tank_barrel', type: 'box', parentNode: recoilPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}