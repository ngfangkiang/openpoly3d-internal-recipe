// Asset: rts_scout_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (Tracked Recon Tank)
// Features: Sloped beveled armor, dual caterpillar tracks, 360-deg turret, recoiling autocannon, optional radar & ERA skirts

export const meta = {
    id: 'rts_scout_tank',
    name: 'RTS Scout Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'rotating_turret', 'firing_weapon', 'recon_radar'],
    sceneTags: ['tank', 'scout', 'rts', 'military', 'tracked', 'armor', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'olive_recon',
            options: ['olive_recon', 'desert_sand', 'arctic_ghost', 'faction_cobalt']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.40, min: 3.00, max: 3.80, step: 0.20 },
        hasReconRadar: { type: 'boolean', group: 'structure', default: true },
        hasSideSkirts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Recon',
            values: {
                colorway: 'olive_recon',
                accentColor: '',
                hullLength: 3.40,
                hasReconRadar: true,
                hasSideSkirts: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Light Striker',
            values: {
                colorway: 'desert_sand',
                accentColor: '',
                hullLength: 3.00,
                hasReconRadar: false,
                hasSideSkirts: false,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Heavy Recon Mk.II',
            values: {
                colorway: 'faction_cobalt',
                accentColor: '',
                hullLength: 3.80,
                hasReconRadar: true,
                hasSideSkirts: true,
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Night Stalker',
            values: {
                colorway: 'arctic_ghost',
                accentColor: '#00E5FF',
                hullLength: 3.40,
                hasReconRadar: true,
                hasSideSkirts: false,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Assault Flanker',
            values: {
                colorway: 'desert_sand',
                accentColor: '#FF9E2C',
                hullLength: 3.60,
                hasReconRadar: false,
                hasSideSkirts: true,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['rts_heavy_tank', 'rts_radar_truck', 'rts_command_bunker', 'rts_recon_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTrackAssembly, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_recon', 'desert_sand', 'arctic_ghost', 'faction_cobalt'], 'olive_recon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.00, 3.80, 3.40);
    const hasReconRadar = options.hasReconRadar !== undefined ? Boolean(options.hasReconRadar) : true;
    const hasSideSkirts = options.hasSideSkirts !== undefined ? Boolean(options.hasSideSkirts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasReconRadar, hasSideSkirts, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_recon: {
            armor: '#4E5D46',
            armorSec: '#3A4635',
            trim: '#2B3036',
            wheelHub: '#596652',
            accent: '#FF9E2C',
            unitCode: 'R-04',
            stripe: '#E8C547'
        },
        desert_sand: {
            armor: '#C9B186',
            armorSec: '#A68D63',
            trim: '#3A342C',
            wheelHub: '#9A835E',
            accent: '#FF9E2C',
            unitCode: 'D-12',
            stripe: '#C93B4B'
        },
        arctic_ghost: {
            armor: '#DCE4EC',
            armorSec: '#9AA8B6',
            trim: '#2C3440',
            wheelHub: '#7C8996',
            accent: '#00E5FF',
            unitCode: 'A-07',
            stripe: '#2F6FD6'
        },
        faction_cobalt: {
            armor: '#365B8C',
            armorSec: '#243D60',
            trim: '#232830',
            wheelHub: '#466C9E',
            accent: '#00E5FF',
            unitCode: 'C-09',
            stripe: '#F4C430'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_recon;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        innerHullW: 1.32 * S,
        sponsonW: 2.18 * S,
        hullBotY: 0.30 * S,
        hullMidY: 0.72 * S,
        hullDeckY: 1.02 * S,
        trackCenterX: 0.90 * S,
        trackW: 0.42 * S,
        trackThick: 0.055 * S,
        trackCenterY: 0.34 * S,
        rTrackWheel: 0.27 * S,
        rRoadWheel: 0.24 * S,
        zTrackFront: hullLength * 0.39 * S,
        zTrackRear: -hullLength * 0.39 * S,
        turretZ: -0.06 * S,
        turretW: 1.38 * S,
        turretH: 0.48 * S,
        turretFrontZ: 0.74 * S,
        turretRearZ: -0.82 * S,
        mantletLocalY: 0.26 * S,
        mantletLocalZ: 0.68 * S,
        barrelLen: 1.78 * S,
        recoilStroke: 0.24 * S,
        hasReconRadar,
        hasSideSkirts
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.46,
        metalness: 0.14,
        hdrMetalness: 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmorSec = makeMat('mat_tank_armor_sec', 'secondary_trim', {
        color: pal.armorSec,
        roughness: 0.56,
        metalness: 0.18,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.68,
        metalness: 0.22,
        microKind: 'metal'
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#262A30',
        roughness: 0.86,
        metalness: 0.10,
        microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'secondary_trim', {
        color: '#1C1F24',
        roughness: 0.90,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matWheelRubber = makeMat('mat_tank_wheel_rubber', 'secondary_trim', {
        color: '#20242A',
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', {
        color: pal.wheelHub,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matGunMetal = makeMat('mat_tank_gunmetal', 'metal_hardware', {
        color: '#464E58',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#C89B4B',
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_tank_stowage', 'cloth_accent', {
        color: '#6B5A43',
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matOpticGlass = makeMat('mat_tank_optic_glass', 'glass_clear', {
        color: '#7CE0F9',
        roughness: 0.10,
        metalness: 0.22,
        transparent: true,
        opacity: 0.66,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: '#FFF4D6',
        roughness: 0.14,
        metalness: 0.06,
        emissive: '#FFE8B0',
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFE8B0',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFE8B0',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.40,
        nightUseAccent: false
    });
    const matFactionGlow = makeMat('mat_tank_faction_glow', 'emissive_core', {
        color: accentHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_tank_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.18);
        ctx.lineTo(w * 0.26, h * 0.18);
        ctx.lineTo(w * 0.38, h * 0.50);
        ctx.lineTo(w * 0.26, h * 0.82);
        ctx.lineTo(w * 0.08, h * 0.82);
        ctx.lineTo(w * 0.20, h * 0.50);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.44, h * 0.20, w * 0.48, h * 0.60);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, w * 0.68, h * 0.52, w * 0.42);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.08 });

    const matIffDecal = makeCanvasDecal('mat_tank_iff_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.12);
        ctx.lineTo(w * 0.88, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.88);
        ctx.lineTo(w * 0.12, h * 0.50);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#F5F7FA';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.27);
        ctx.lineTo(w * 0.72, h * 0.68);
        ctx.lineTo(w * 0.28, h * 0.68);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.50, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_recon;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_sec) matByName.mat_tank_armor_sec.color.set(p.armorSec);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.wheelHub);
        if (matByName.mat_tank_faction_glow) {
            matByName.mat_tank_faction_glow.color.set(ax);
            setDayEmissive(matByName.mat_tank_faction_glow, ax, 0.35);
            setNightEmissive(matByName.mat_tank_faction_glow, ax, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- PRIMARY HULL (Lower Tub + Sloped Glacis + Upper Sponsons) ----
    const lowerHullProfile = [
        [-L.hullHalfL + 0.14 * S, L.hullBotY],
        [L.hullHalfL - 0.32 * S, L.hullBotY],
        [L.hullHalfL - 0.04 * S, L.hullMidY - 0.06 * S],
        [L.hullHalfL - 0.52 * S, L.hullDeckY],
        [-L.hullHalfL + 0.04 * S, L.hullDeckY],
        [-L.hullHalfL - 0.02 * S, L.hullMidY + 0.04 * S]
    ];
    const lowerHullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerHullProfile, L.innerHullW, 0.036 * S, {
        axis: 'x',
        cornerRadius: 0.04 * S,
        bevelSegments: 2
    }));
    const lowerHullMesh = markNamedPart(makeMesh('hull_lower_tub', lowerHullGeo, matArmor));
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const sponsonProfile = [
        [-L.hullHalfL + 0.02 * S, L.hullMidY - 0.02 * S],
        [L.hullHalfL - 0.04 * S, L.hullMidY - 0.02 * S],
        [L.hullHalfL - 0.18 * S, L.hullMidY + 0.14 * S],
        [L.hullHalfL - 0.56 * S, L.hullDeckY - 0.02 * S],
        [-L.hullHalfL + 0.04 * S, L.hullDeckY - 0.02 * S]
    ];
    const sponsonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sponsonProfile, L.sponsonW, 0.028 * S, {
        axis: 'x',
        cornerRadius: 0.03 * S,
        bevelSegments: 2
    }));
    const sponsonMesh = markNamedPart(makeMesh('hull_upper_sponsons', sponsonGeo, matArmorSec));
    chassisPivot.add(sponsonMesh);
    sponsonGeo.dispose();

    // Front armored glacis reinforcement plate + driver periscope visor
    const glacisPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.075 * S, 0.56 * S, 0.018 * S, 2, 2.4));
    const glacisPlate = makeMesh('hull_glacis_armor', glacisPlateGeo, matArmor);
    glacisPlate.position.set(0, L.hullMidY + 0.16 * S, L.hullHalfL - 0.30 * S);
    glacisPlate.rotation.x = 0.54;
    chassisPivot.add(glacisPlate);
    glacisPlateGeo.dispose();

    const driverHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.34 * S, 0.022 * S, 2, 2.4));
    const driverHood = makeMesh('driver_hatch_hood', driverHoodGeo, matArmorSec);
    driverHood.position.set(0, L.hullDeckY + 0.045 * S, L.hullHalfL - 0.72 * S);
    chassisPivot.add(driverHood);
    driverHoodGeo.dispose();

    const driverVisorGeo = makeRoundedBox(0.32 * S, 0.055 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    const driverVisor = makeMesh('driver_periscope_glass', driverVisorGeo, matOpticGlass, false);
    driverVisor.position.set(0, L.hullDeckY + 0.065 * S, L.hullHalfL - 0.55 * S);
    chassisPivot.add(driverVisor);
    driverVisorGeo.dispose();

    // Front bumper bar, tow shackles & headlights
    const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.11 * S, 0.14 * S, 0.02 * S, 2, 2.5));
    const frontBumper = makeMesh('front_tow_bumper', frontBumperGeo, matTrim);
    frontBumper.position.set(0, L.hullMidY - 0.12 * S, L.hullHalfL - 0.06 * S);
    chassisPivot.add(frontBumper);
    frontBumperGeo.dispose();

    const shackleGeo = makeTaperedTube([
        [0, 0.045 * S, -0.02 * S],
        [0, 0.045 * S, 0.08 * S],
        [0, -0.045 * S, 0.08 * S],
        [0, -0.045 * S, -0.02 * S]
    ], 0.018 * S, 10, 6);
    const hlHoodGeo = makeRecessedPanel(0.24 * S, 0.13 * S, 0.14 * S, 0.022 * S, 0.04 * S, 0.008 * S);
    const hlLensGeo = makeRoundedBox(0.16 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    const tlHoodGeo = makeRecessedPanel(0.22 * S, 0.11 * S, 0.08 * S, 0.018 * S, 0.03 * S, 0.006 * S);
    const tlLensGeo = makeRoundedBox(0.15 * S, 0.06 * S, 0.024 * S, 0.006 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shackle = makeMesh(`front_tow_shackle_${tag}`, shackleGeo, matBrass);
        shackle.position.set(sgn * 0.42 * S, L.hullMidY - 0.12 * S, L.hullHalfL + 0.01 * S);
        chassisPivot.add(shackle);

        const hlHood = makeMesh(`headlight_guard_${tag}`, hlHoodGeo, matTrim);
        hlHood.position.set(sgn * 0.84 * S, L.hullMidY + 0.16 * S, L.hullHalfL - 0.18 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, L.hullMidY + 0.16 * S, L.hullHalfL - 0.12 * S);
        chassisPivot.add(hlHood, hlLens);

        const tlHood = makeMesh(`taillight_guard_${tag}`, tlHoodGeo, matTrim);
        tlHood.rotation.y = Math.PI;
        tlHood.position.set(sgn * 0.82 * S, L.hullDeckY - 0.12 * S, -L.hullHalfL + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, tlLensGeo, matTailLight, false);
        tlLens.position.set(sgn * 0.82 * S, L.hullDeckY - 0.12 * S, -L.hullHalfL - 0.012 * S);
        chassisPivot.add(tlHood, tlLens);
    }
    shackleGeo.dispose();
    hlHoodGeo.dispose();
    hlLensGeo.dispose();
    tlHoodGeo.dispose();
    tlLensGeo.dispose();

    // Rear engine deck louvers + twin exhaust mufflers (back_34 & top_down hero detail)
    const engineDeckGeo = makeRecessedPanel(1.18 * S, 0.07 * S, 0.68 * S, 0.055 * S, 0.036 * S, 0.012 * S, { upAxis: '+y' });
    const engineDeck = markNamedPart(makeMesh('rear_engine_louver_bay', engineDeckGeo, matTrim));
    engineDeck.position.set(0, L.hullDeckY + 0.025 * S, -L.hullHalfL + 0.46 * S);
    chassisPivot.add(engineDeck);
    engineDeckGeo.dispose();

    const louverFinGeo = makeRoundedBox(1.02 * S, 0.022 * S, 0.045 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`engine_louver_fin_${i + 1}`, louverFinGeo, matArmorSec);
        fin.position.set(0, L.hullDeckY + 0.042 * S, -L.hullHalfL + 0.24 * S + i * 0.145 * S);
        fin.rotation.x = 0.22;
        chassisPivot.add(fin);
    }
    louverFinGeo.dispose();

    const mufflerGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0.015 * S],
        [0.095 * S, 0.05 * S],
        [0.095 * S, 0.36 * S],
        [0.085 * S, 0.40 * S],
        [0, 0.42 * S]
    ], lodSeg(10, 8));
    mufflerGeo.rotateZ(Math.PI * 0.5);
    const exhaustTipGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0.01 * S],
        [0.046 * S, 0.14 * S],
        [0.032 * S, 0.14 * S],
        [0, 0.12 * S]
    ], lodSeg(8, 6));
    exhaustTipGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const muf = makeMesh(`rear_muffler_${tag}`, mufflerGeo, matGunMetal);
        muf.position.set(sgn * (0.46 * S), L.hullMidY + 0.14 * S, -L.hullHalfL - 0.06 * S);
        const tip = makeMesh(`rear_exhaust_tip_${tag}`, exhaustTipGeo, matTrim);
        tip.position.set(sgn * (0.34 * S), L.hullMidY + 0.14 * S, -L.hullHalfL - 0.08 * S);
        chassisPivot.add(muf, tip);
    }
    mufflerGeo.dispose();
    exhaustTipGeo.dispose();

    // ---- DUAL CATERPILLAR TRACKS + SUSPENSION ROAD WHEELS ----
    const sprocketGeo = makeLatheProfile([
        [0, -0.15 * S],
        [L.rTrackWheel * 0.86, -0.15 * S],
        [L.rTrackWheel * 0.94, -0.11 * S],
        [L.rTrackWheel * 0.94, 0.11 * S],
        [L.rTrackWheel * 0.86, 0.15 * S],
        [0, 0.15 * S]
    ], lodSeg(14, 10));
    sprocketGeo.rotateZ(Math.PI * 0.5);

    const roadWheelRubberGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rRoadWheel, -0.14 * S],
        [L.rRoadWheel, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(14, 10));
    roadWheelRubberGeo.rotateZ(Math.PI * 0.5);

    const roadWheelHubGeo = makeLatheProfile([
        [0, -0.165 * S],
        [L.rRoadWheel * 0.64, -0.165 * S],
        [L.rRoadWheel * 0.72, -0.135 * S],
        [L.rRoadWheel * 0.72, 0.135 * S],
        [L.rRoadWheel * 0.64, 0.165 * S],
        [0, 0.165 * S]
    ], lodSeg(12, 8));
    roadWheelHubGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = buildTrackAssembly(
            `track_${side}`,
            chassisPivot,
            L.zTrackFront,
            L.zTrackRear,
            L.trackCenterY,
            L.rTrackWheel,
            L.trackW,
            L.trackThick,
            12,
            matTrackBelt,
            matTrackPad
        );
        trackGrp.position.x = sgn * L.trackCenterX;

        const frontPivot = mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.trackCenterY + 0.04 * S, L.zTrackFront], {
            role: 'wheel_roll',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        });
        frontPivot.add(makeMesh(`drive_sprocket_${side}`, sprocketGeo, matWheelHub));

        const rearPivot = mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.trackCenterY + 0.04 * S, L.zTrackRear], {
            role: 'wheel_roll',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        });
        rearPivot.add(makeMesh(`idler_wheel_${side}`, sprocketGeo, matWheelHub));

        const roadCount = 3;
        for (let i = 0; i < roadCount; i++) {
            const u = (i + 1) / (roadCount + 1);
            const zW = L.zTrackRear + (L.zTrackFront - L.zTrackRear) * u;
            const rwPivot = mountPivotAtLocal(`roadwheel_${side}${i + 1}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.trackCenterY - 0.03 * S, zW], {
                role: 'wheel_roll',
                axes: ['x'],
                limitsDeg: { x: [-360, 360] }
            });
            rwPivot.add(
                makeMesh(`roadwheel_tire_${side}${i + 1}`, roadWheelRubberGeo, matWheelRubber),
                makeMesh(`roadwheel_hub_${side}${i + 1}`, roadWheelHubGeo, matWheelHub)
            );
        }
    }

    // Mechanical axle shafts bridging hull tub to both track runs
    makeStrutBetween('axle_drive_front', [-L.trackCenterX, L.trackCenterY + 0.04 * S, L.zTrackFront], [L.trackCenterX, L.trackCenterY + 0.04 * S, L.zTrackFront], 0.055 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('axle_idler_rear', [-L.trackCenterX, L.trackCenterY + 0.04 * S, L.zTrackRear], [L.trackCenterX, L.trackCenterY + 0.04 * S, L.zTrackRear], 0.055 * S, matTrim, { parent: chassisPivot });
    for (let i = 0; i < 3; i++) {
        const u = (i + 1) / 4;
        const zW = L.zTrackRear + (L.zTrackFront - L.zTrackRear) * u;
        makeStrutBetween(`axle_road_${i + 1}`, [-L.trackCenterX, L.trackCenterY - 0.03 * S, zW], [L.trackCenterX, L.trackCenterY - 0.03 * S, zW], 0.042 * S, matTrim, { parent: chassisPivot });
    }
    sprocketGeo.dispose();
    roadWheelRubberGeo.dispose();
    roadWheelHubGeo.dispose();

    // Optional Armored Side Skirts + ERA Reactive Blocks (Structure Knob)
    if (L.hasSideSkirts) {
        const skirtLen = (L.zTrackFront - L.zTrackRear) + 0.28 * S;
        const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.34 * S, skirtLen, 0.014 * S, 2, 2.4));
        const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.22 * S, 0.34 * S, 0.012 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const skirt = markNamedPart(makeMesh(`side_armor_skirt_${tag}`, skirtGeo, matArmor));
            skirt.position.set(sgn * (L.sponsonW * 0.5 + 0.035 * S), L.hullMidY - 0.08 * S, 0);
            chassisPivot.add(skirt);

            for (let b = 0; b < 4; b++) {
                const zEra = -skirtLen * 0.34 + b * (skirtLen * 0.225);
                const era = makeMesh(`era_block_${tag}_${b + 1}`, eraGeo, matArmorSec);
                era.position.set(sgn * (L.sponsonW * 0.5 + 0.072 * S), L.hullMidY - 0.06 * S, zEra);
                chassisPivot.add(era);
            }
        }
        skirtGeo.dispose();
        eraGeo.dispose();
    }

    // ---- TURRET RING & 360-DEG SLEWING SCOUT TURRET ----
    const ringGeo = makeLatheProfile([
        [0, 0],
        [0.64 * S, 0],
        [0.64 * S, 0.065 * S],
        [0.58 * S, 0.08 * S],
        [0, 0.08 * S]
    ], lodSeg(18, 12));
    const turretRing = makeMesh('hull_turret_ring', ringGeo, matTrim);
    turretRing.position.set(0, L.hullDeckY - 0.01 * S, L.turretZ);
    chassisPivot.add(turretRing);
    ringGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.hullDeckY + 0.055 * S, L.turretZ], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    // Faceted beveled low-profile scout turret body
    const turretProfile = [
        [L.turretRearZ + 0.14 * S, 0],
        [L.turretFrontZ - 0.10 * S, 0],
        [L.turretFrontZ, 0.16 * S],
        [L.turretFrontZ - 0.24 * S, L.turretH],
        [L.turretRearZ + 0.06 * S, L.turretH],
        [L.turretRearZ, 0.18 * S]
    ];
    const turretCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretProfile, L.turretW * 0.78, 0.042 * S, {
        axis: 'x',
        cornerRadius: 0.035 * S,
        bevelSegments: 2
    }));
    const turretCoreMesh = markNamedPart(makeMesh('turret_main_armor', turretCoreGeo, matArmor));
    turretPivot.add(turretCoreMesh);
    turretCoreGeo.dispose();

    // Angled side turret cheek armor pods + smoke grenade launchers
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 1.12 * S, 0.024 * S, 2, 2.3));
    const smokeTubeGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.032 * S, 0.18 * S],
        [0.022 * S, 0.18 * S],
        [0, 0.16 * S]
    ], 8);
    smokeTubeGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_cheek_armor_${tag}`, cheekGeo, matArmorSec);
        cheek.position.set(sgn * (L.turretW * 0.44), 0.22 * S, -0.04 * S);
        cheek.rotation.z = -sgn * 0.22;
        turretPivot.add(cheek);

        for (let k = 0; k < 3; k++) {
            const tube = makeMesh(`smoke_launcher_${tag}_${k + 1}`, smokeTubeGeo, matGunMetal);
            tube.position.set(sgn * (L.turretW * 0.54), 0.26 * S + k * 0.045 * S, 0.32 * S - k * 0.06 * S);
            tube.rotation.set(-0.42, sgn * 0.34, 0);
            turretPivot.add(tube);
        }
    }
    cheekGeo.dispose();
    smokeTubeGeo.dispose();

    // Commander Cupola + Articulated Hatch + Periscope Blocks
    const cupolaBaseGeo = makeLatheProfile([
        [0, 0],
        [0.29 * S, 0],
        [0.29 * S, 0.11 * S],
        [0.26 * S, 0.13 * S],
        [0, 0.13 * S]
    ], lodSeg(14, 10));
    const cupola = markNamedPart(makeMesh('commander_cupola', cupolaBaseGeo, matArmorSec));
    cupola.position.set(0.22 * S, L.turretH - 0.015 * S, -0.14 * S);
    turretPivot.add(cupola);
    cupolaBaseGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [0.22 * S, L.turretH + 0.11 * S, -0.40 * S], {
        role: 'hatch_hinge',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] }
    }));
    const hatchGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.23 * S, 0.045 * S],
        [0, 0.055 * S]
    ], lodSeg(12, 8));
    const hatchLid = makeMesh('commander_hatch_lid', hatchGeo, matArmor);
    hatchLid.position.set(0, 0, 0.26 * S);
    hatchPivot.add(hatchLid);
    hatchGeo.dispose();

    // Rear Turret Bustle Stowage Basket + Asymmetric Bedroll + Faction IFF Beacon Strip
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.24 * S, 0.34 * S, 0.02 * S, 2, 2.5));
    const bustle = makeMesh('turret_bustle_rack', bustleGeo, matTrim);
    bustle.position.set(0, 0.26 * S, L.turretRearZ - 0.14 * S);
    turretPivot.add(bustle);
    bustleGeo.dispose();

    const bedrollGeo = makeLatheProfile([
        [0, -0.34 * S],
        [0.095 * S, -0.32 * S],
        [0.105 * S, 0],
        [0.095 * S, 0.32 * S],
        [0, 0.34 * S]
    ], 10);
    bedrollGeo.rotateZ(Math.PI * 0.5);
    const bedroll = makeMesh('turret_stowage_bedroll', bedrollGeo, matCloth);
    bedroll.position.set(-0.14 * S, 0.42 * S, L.turretRearZ - 0.14 * S);
    turretPivot.add(bedroll);
    bedrollGeo.dispose();

    const factionStripGeo = makeRoundedBox(0.56 * S, 0.045 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    const factionStrip = makeMesh('turret_faction_beacon', factionStripGeo, matFactionGlow, false);
    factionStrip.position.set(0, 0.30 * S, L.turretRearZ - 0.315 * S);
    turretPivot.add(factionStrip);
    factionStripGeo.dispose();

    // Asymmetric Left Side: Thermal Sight Pod + Whip Radio Antenna
    const opticPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.28 * S, 0.022 * S, 2, 2.4));
    const opticPod = makeMesh('turret_thermal_sight', opticPodGeo, matTrim);
    opticPod.position.set(-0.34 * S, L.turretH + 0.09 * S, 0.24 * S);
    const opticLensGeo = makeRoundedBox(0.15 * S, 0.12 * S, 0.03 * S, 0.006 * S, 1, 2.6);
    const opticLens = makeMesh('turret_thermal_lens', opticLensGeo, matOpticGlass, false);
    opticLens.position.set(-0.34 * S, L.turretH + 0.09 * S, 0.385 * S);
    const opticCoreGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.02 * S, 0.005 * S, 1, 2.6);
    const opticCore = makeMesh('turret_thermal_core', opticCoreGeo, matFactionGlow, false);
    opticCore.position.set(-0.34 * S, L.turretH + 0.09 * S, 0.37 * S);
    turretPivot.add(opticPod, opticLens, opticCore);
    opticPodGeo.dispose();
    opticLensGeo.dispose();
    opticCoreGeo.dispose();

    const antBaseGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.035 * S, 0.08 * S], [0, 0.08 * S]], 8);
    const antBase = makeMesh('radio_antenna_base', antBaseGeo, matBrass);
    antBase.position.set(0.42 * S, L.turretH - 0.01 * S, L.turretRearZ + 0.16 * S);
    const antWhipGeo = makeTaperedTube([
        [0, 0, 0],
        [0.02 * S, 0.42 * S, -0.05 * S],
        [0.05 * S, 0.88 * S, -0.14 * S]
    ], [0.014 * S, 0.009 * S, 0.005 * S], 10, 6);
    const antWhip = makeMesh('radio_antenna_whip', antWhipGeo, matGunMetal);
    antWhip.position.set(0.42 * S, L.turretH + 0.06 * S, L.turretRearZ + 0.16 * S);
    turretPivot.add(antBase, antWhip);
    antBaseGeo.dispose();
    antWhipGeo.dispose();

    // Optional Rotating Scout Radar Mast (Structure Knob)
    if (L.hasReconRadar) {
        const mastPostGeo = makeLatheProfile([
            [0, 0],
            [0.065 * S, 0],
            [0.052 * S, 0.32 * S],
            [0, 0.32 * S]
        ], 10);
        const mastPost = makeMesh('recon_radar_mast', mastPostGeo, matTrim);
        mastPost.position.set(-0.34 * S, L.turretH - 0.01 * S, -0.44 * S);
        turretPivot.add(mastPost);
        mastPostGeo.dispose();

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', turretPivot, [-0.34 * S, L.turretH + 0.31 * S, -0.44 * S], {
            role: 'radar_spin',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        }));
        const radarBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.14 * S, 0.09 * S, 0.02 * S, 2, 2.4));
        const radarBar = makeMesh('recon_radar_array', radarBarGeo, matArmorSec);
        const radarFaceGeo = makeRoundedBox(0.46 * S, 0.075 * S, 0.03 * S, 0.008 * S, 1, 2.5);
        const radarFace = makeMesh('recon_radar_emitter', radarFaceGeo, matFactionGlow, false);
        radarFace.position.set(0, 0, 0.045 * S);
        radarPivot.add(radarBar, radarFace);
        radarBarGeo.dispose();
        radarFaceGeo.dispose();
    }

    // ---- ARTICULATED GUN MANTLET + RECOILING HIGH-VELOCITY AUTOCANNON ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.mantletLocalY, L.mantletLocalZ], {
        role: 'barrel_pitch',
        axes: ['x'],
        limitsDeg: { x: [-28, 10] }
    }));

    const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.28 * S, 0.26 * S, 0.035 * S, 2, 2.3));
    const mantletMesh = markNamedPart(makeMesh('cannon_gun_mantlet', mantletGeo, matArmorSec));
    barrelPitchPivot.add(mantletMesh);
    mantletGeo.dispose();

    const coaxGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.022 * S, 0.42 * S],
        [0.015 * S, 0.42 * S],
        [0, 0.40 * S]
    ], 8);
    coaxGeo.rotateX(Math.PI * 0.5);
    const coaxBarrel = makeMesh('coaxial_mg_barrel', coaxGeo, matGunMetal);
    coaxBarrel.position.set(0.16 * S, 0.02 * S, 0.08 * S);
    barrelPitchPivot.add(coaxBarrel);
    coaxGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.12 * S], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilHost = makeOffsetGroup(recoilPivot, 'recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.090 * S, 0.36 * S],
        [0.068 * S, 0.40 * S],
        [0.064 * S, 0.72 * S],
        [0.086 * S, 0.76 * S],
        [0.086 * S, 1.06 * S],
        [0.056 * S, 1.10 * S],
        [0.048 * S, L.barrelLen - 0.16 * S],
        [0.072 * S, L.barrelLen - 0.14 * S],
        [0.074 * S, L.barrelLen],
        [0.042 * S, L.barrelLen],
        [0, L.barrelLen - 0.04 * S]
    ], lodSeg(14, 10));
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('main_cannon_barrel', barrelGeo, matGunMetal));
    recoilHost.add(barrelMesh);
    barrelGeo.dispose();

    const brakeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.13 * S, 0.22 * S, 0.022 * S, 2, 2.4));
    const brakeCollar = makeMesh('cannon_muzzle_brake', brakeCollarGeo, matTrim);
    brakeCollar.position.set(0, 0, L.barrelLen - 0.09 * S);
    recoilHost.add(brakeCollar);
    brakeCollarGeo.dispose();

    // ---- 512px TACTICAL LIVERY & TOP-DOWN RTS IFF DECALS ----
    mountSurfaceDecal('decal_turret_iff_top', turretCoreMesh, matIffDecal, [0.62 * S, 0.62 * S], {
        face: '+y',
        surfaceOffset: 0.005,
        offsetUV: [-0.08 * S, 0.02 * S],
        conformToSurface: 'auto',
        parent: turretPivot
    });
    mountSurfaceDecal('decal_glacis_unit', glacisPlate, matUnitDecal, [0.58 * S, 0.28 * S], {
        face: '+y',
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        parent: glacisPlate
    });

    // ---- SOCKETS & ANALYTICAL PHYSICS COLLIDERS ----
    addSocket('driver_seat', chassisPivot, [0, L.hullDeckY - 0.18 * S, L.hullHalfL - 0.72 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', recoilHost, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('pintle_mount', turretPivot, [0.22 * S, L.turretH + 0.14 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });

    addCollider({
        name: 'col_tank_hull',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, 0.56 * S, 0],
        halfExtents: [L.sponsonW * 0.52, 0.50 * S, L.hullHalfL],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tank_turret',
        type: 'box',
        parentNode: turretPivot,
        center: [0, L.turretH * 0.52, -0.04 * S],
        halfExtents: [L.turretW * 0.52, L.turretH * 0.55, 0.82 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tank_barrel',
        type: 'capsule',
        parentNode: barrelPitchPivot,
        center: [0, 0, L.barrelLen * 0.52],
        radius: 0.10 * S,
        height: L.barrelLen,
        axis: 'z',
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
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rTrackWheel.toFixed(4)),
            wheelbase: Number((L.zTrackFront - L.zTrackRear).toFixed(4))
        }
    });
}