// Asset: rts_recon_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Tracked Recon Tank
// Knobs: colorway, accentColor, hullLength, hasReconRadar, openAmount, nightMode, scale

export const meta = {
    id: 'rts_recon_tank',
    name: 'RTS Recon Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'recon_scanner', 'openable_hatch'],
    sceneTags: ['military', 'tank', 'recon', 'rts', 'tracked', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_recon', options: ['olive_recon', 'desert_sand', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.6, min: 3.2, max: 4.0, step: 0.2 },
        hasReconRadar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Recon',
            values: { colorway: 'olive_recon', accentColor: '', hullLength: 3.6, hasReconRadar: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Desert Scout',
            values: { colorway: 'desert_sand', accentColor: '', hullLength: 3.2, hasReconRadar: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Recon Deployed',
            values: { colorway: 'olive_recon', accentColor: '', hullLength: 4.0, hasReconRadar: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_ghost', accentColor: '#00E5FF', hullLength: 3.8, hasReconRadar: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fast Assault Open',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', hullLength: 3.4, hasReconRadar: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_siege_tank', 'tactical_radar_truck', 'armored_recon_apc', 'forward_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTrackAssembly, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_recon', 'desert_sand', 'arctic_ghost'], 'olive_recon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.2, 4.0, 3.6);
    const hasReconRadar = options.hasReconRadar !== undefined ? Boolean(options.hasReconRadar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasReconRadar, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_recon: { armor: '#4E5D46', armorAlt: '#3D4937', trim: '#2A2F35', metal: '#6E7884', brass: '#C9A24B', optic: '#00E5FF', head: '#FFF2CC', decalFg: '#E8E3C8' },
        desert_sand: { armor: '#C4A476', armorAlt: '#A3845A', trim: '#38322B', metal: '#78736C', brass: '#D4A24C', optic: '#FF9E2C', head: '#FFF4D6', decalFg: '#2E2820' },
        arctic_ghost: { armor: '#CFD9E2', armorAlt: '#9AA8B6', trim: '#28313B', metal: '#748292', brass: '#B6C4D4', optic: '#00E5FF', head: '#E6F7FF', decalFg: '#1F2A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_recon;
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullHalfL: hullLength * 0.5 * S,
        hullW: 1.38 * S,
        hullHalfW: 0.69 * S,
        groundClearance: 0.24 * S,
        hullTopY: 1.04 * S,
        trackW: 0.34 * S,
        trackOffsetX: 0.88 * S,
        rRoadWheel: 0.27 * S,
        trackCenterY: 0.33 * S,
        trackFrontZ: hullLength * 0.37 * S,
        trackRearZ: -hullLength * 0.37 * S,
        turretZ: -0.06 * S,
        turretBaseY: 1.05 * S,
        turretH: 0.54 * S,
        turretW: 1.24 * S,
        turretLen: 1.56 * S,
        rTurretRing: 0.56 * S,
        barrelLocalY: 0.29 * S,
        mantletZ: 0.68 * S,
        barrelLen: 1.88 * S,
        recoilStroke: 0.24 * S
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', { color: pal.armor, roughness: 0.68, metalness: 0.14, microKind: 'panel_lines' });
    const matArmorAlt = makeMat('mat_tank_armor_alt', 'primary_surface', { color: pal.armorAlt, roughness: 0.72, metalness: 0.12, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.16, microKind: 'metal' });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', { color: '#24282E', roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', { color: '#454C56', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84 });
    const matWheelRubber = makeMat('mat_tank_wheel_rubber', 'secondary_trim', { color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matWheelHub = makeMat('mat_tank_wheel_hub', 'metal_hardware', { color: pal.armorAlt, roughness: 0.46, metalness: 0.38, hdrMetalness: 0.72, aoAxis: 'radial_x' });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matGunMetal = makeMat('mat_tank_gunmetal', 'metal_hardware', { color: '#4A525C', roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', { color: '#7AC8E8', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false });
    const matOptic = makeMat('mat_tank_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.08,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.38, nightEmissive: opticHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: pal.head, roughness: 0.12, metalness: 0.05,
        emissive: pal.head, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: pal.head, dayEmissiveIntensity: 0.24, nightEmissive: pal.head, nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalStencilMat = makeCanvasDecal('mat_tank_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.decalFg;
        ctx.fillStyle = pal.decalFg;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.52);
        ctx.lineTo(w * 0.28, h * 0.22);
        ctx.lineTo(w * 0.44, h * 0.52);
        ctx.lineTo(w * 0.28, h * 0.80);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.51, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RCN-07', w * 0.49, h * 0.52, w * 0.46);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_recon;
        const ox = rHex(applied.accentColor, p.optic);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_armor_alt) matByName.mat_tank_armor_alt.color.set(p.armorAlt);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_wheel_hub) matByName.mat_tank_wheel_hub.color.set(p.armorAlt);
        if (matByName.mat_tank_wheel_rim) matByName.mat_tank_wheel_rim.color.set(p.metal);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_optic) {
            matByName.mat_tank_optic.color.set(ox);
            setDayEmissive(matByName.mat_tank_optic, ox, 0.38);
            setNightEmissive(matByName.mat_tank_optic, ox, 1.55);
        }
        if (matByName.mat_tank_headlight) {
            matByName.mat_tank_headlight.color.set(p.head);
            setDayEmissive(matByName.mat_tank_headlight, p.head, 0.24);
            setNightEmissive(matByName.mat_tank_headlight, p.head, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const hullPts = [
        [-L.hullHalfL * 0.84, L.groundClearance],
        [L.hullHalfL * 0.72, L.groundClearance],
        [L.hullHalfL, L.groundClearance + 0.30 * S],
        [L.hullHalfL * 0.62, L.hullTopY],
        [-L.hullHalfL * 0.88, L.hullTopY],
        [-L.hullHalfL, L.hullTopY - 0.16 * S],
        [-L.hullHalfL * 0.96, L.groundClearance + 0.18 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, L.hullW, 0.04 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const hullMesh = markNamedPart(makeMesh('tank_main_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const glacisPlate = makeMesh('hull_glacis_armor', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.78, 0.07 * S, 0.64 * S, 0.016 * S, 2, 2.4)), matArmorAlt);
    glacisPlate.position.set(0, L.groundClearance + 0.56 * S, L.hullHalfL * 0.80);
    glacisPlate.rotation.x = 0.62;
    chassisPivot.add(glacisPlate);

    const driverHood = makeMesh('driver_viewport_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.15 * S, 0.34 * S, 0.02 * S, 2, 2.4)), matArmorAlt);
    driverHood.position.set(0, L.hullTopY + 0.055 * S, L.hullHalfL * 0.52);
    const driverVisor = makeMesh('driver_visor_frame', makeRecessedPanel(0.36 * S, 0.095 * S, 0.06 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
    driverVisor.position.set(0, L.hullTopY + 0.065 * S, L.hullHalfL * 0.52 + 0.155 * S);
    const driverGlass = makeMesh('driver_visor_glass', makeRoundedBox(0.30 * S, 0.052 * S, 0.018 * S, 0.005 * S, 1, 2.4), matGlass, false);
    driverGlass.position.set(0, L.hullTopY + 0.065 * S, L.hullHalfL * 0.52 + 0.168 * S);
    chassisPivot.add(driverHood, driverVisor, driverGlass);

    const grilleGeo = makeRecessedPanel(0.50 * S, 0.05 * S, 0.66 * S, 0.035 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grille = makeMesh(`engine_grille_${tag}`, grilleGeo, matTrim);
        grille.position.set(sgn * 0.32 * S, L.hullTopY + 0.016 * S, -L.hullHalfL * 0.54);
        chassisPivot.add(grille);
    }
    grilleGeo.dispose();

    const sponsonLen = L.hullLen * 0.90;
    const sponsonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.12 * S, 0.13 * S, sponsonLen, 0.02 * S, 2, 2.5));
    const mudguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + 0.10 * S, 0.05 * S, 0.28 * S, 0.012 * S, 2, 2.5));
    const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.24 * S, 0.42 * S, 0.012 * S, 2, 2.4));
    const shackleGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 6, 10);
    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.18 * S], [0.034 * S, 0.20 * S], [0, 0.20 * S]], 10);
    exhaustPipeGeo.rotateX(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = makeMesh(`track_sponson_${side}`, sponsonGeo, matArmor);
        sponson.position.set(sgn * L.trackOffsetX, L.trackCenterY + L.rRoadWheel + 0.14 * S, 0);
        chassisPivot.add(sponson);

        const mudF = makeMesh(`mudguard_f${side}`, mudguardGeo, matTrim);
        mudF.position.set(sgn * L.trackOffsetX, L.trackCenterY + L.rRoadWheel + 0.06 * S, L.hullHalfL * 0.94);
        mudF.rotation.x = 0.52;
        const mudR = makeMesh(`mudguard_r${side}`, mudguardGeo, matTrim);
        mudR.position.set(sgn * L.trackOffsetX, L.trackCenterY + L.rRoadWheel + 0.06 * S, -L.hullHalfL * 0.94);
        mudR.rotation.x = -0.52;
        chassisPivot.add(mudF, mudR);

        for (let i = 0; i < 4; i++) {
            const zEra = -L.hullHalfL * 0.56 + i * (L.hullLen * 0.37 / 3);
            const era = makeMesh(`side_skirt_${side}_${i}`, eraGeo, i % 2 === 0 ? matArmorAlt : matArmor);
            era.position.set(sgn * (L.trackOffsetX + L.trackW * 0.5 + 0.045 * S), L.trackCenterY + L.rRoadWheel - 0.02 * S, zEra);
            chassisPivot.add(era);
        }

        const hlHousing = makeMesh(`headlight_bezel_${side}`, makeRecessedPanel(0.18 * S, 0.13 * S, 0.09 * S, 0.02 * S, 0.03 * S, 0.008 * S), matTrim);
        hlHousing.position.set(sgn * (L.trackOffsetX - 0.02 * S), L.trackCenterY + L.rRoadWheel + 0.23 * S, L.hullHalfL * 0.84);
        const hlLens = makeMesh(`headlight_lens_${side}`, makeRoundedBox(0.12 * S, 0.075 * S, 0.025 * S, 0.008 * S, 1, 2.5), matHeadlight, false);
        hlLens.position.set(sgn * (L.trackOffsetX - 0.02 * S), L.trackCenterY + L.rRoadWheel + 0.23 * S, L.hullHalfL * 0.84 + 0.036 * S);
        chassisPivot.add(hlHousing, hlLens);

        const tlHousing = makeMesh(`taillight_bezel_${side}`, makeRecessedPanel(0.16 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.024 * S, 0.006 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * (L.hullHalfW * 0.72), L.hullTopY - 0.12 * S, -L.hullHalfL + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${side}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * (L.hullHalfW * 0.72), L.hullTopY - 0.12 * S, -L.hullHalfL - 0.012 * S);
        chassisPivot.add(tlHousing, tlLens);

        const shackle = makeMesh(`tow_shackle_f${side}`, shackleGeo, matGunMetal);
        shackle.rotation.y = Math.PI * 0.5;
        shackle.position.set(sgn * 0.42 * S, L.groundClearance + 0.26 * S, L.hullHalfL * 0.94);
        chassisPivot.add(shackle);

        const muffler = makeMesh(`exhaust_muffler_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matTrim);
        muffler.position.set(sgn * 0.36 * S, L.hullTopY - 0.32 * S, -L.hullHalfL - 0.05 * S);
        const exPipe = makeMesh(`exhaust_pipe_${side}`, exhaustPipeGeo, matGunMetal);
        exPipe.position.set(sgn * 0.36 * S, L.hullTopY - 0.32 * S, -L.hullHalfL - 0.06 * S);
        chassisPivot.add(muffler, exPipe);

        const trackAsm = buildTrackAssembly(`track_${side}`, chassisPivot, L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rRoadWheel, L.trackW, 0.055 * S, 12, matTrackBelt, matTrackPad);
        trackAsm.position.x = sgn * L.trackOffsetX;

        const zWheels = [
            L.trackFrontZ,
            L.trackFrontZ * 0.34,
            -L.trackFrontZ * 0.34,
            L.trackRearZ
        ];
        const cornerMap = { 0: `wheel_f${side}_pivot`, 3: `wheel_r${side}_pivot` };
        for (let wi = 0; wi < zWheels.length; wi++) {
            const zw = zWheels[wi];
            makeStrutBetween(`suspension_arm_${side}_${wi}`, [sgn * (L.hullHalfW - 0.04 * S), L.trackCenterY + 0.05 * S, zw], [sgn * L.trackOffsetX, L.trackCenterY, zw], 0.038 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
            const isCorner = wi === 0 || wi === 3;
            const wHost = isCorner
                ? markNamedPart(mountPivotAtLocal(cornerMap[wi], chassisPivot, [sgn * L.trackOffsetX, L.trackCenterY, zw], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                }))
                : chassisPivot;
            const wRes = buildVehicleWheel(`road_wheel_${side}_${wi}`, wHost, {
                scale: S, wheelR: L.rRoadWheel * (isCorner ? 0.96 : 0.92), tireW: L.trackW * 0.84, side, spokeCount: 6
            }, { tire: matWheelRubber, rim: matWheelHub, rotor: matWheelRim, caliper: matTrim });
            if (!isCorner) wRes.group.position.set(sgn * L.trackOffsetX, L.trackCenterY, zw);
        }
    }
    sponsonGeo.dispose();
    mudguardGeo.dispose();
    eraGeo.dispose();
    shackleGeo.dispose();
    exhaustPipeGeo.dispose();

    const fuelDrumGeo = makeLatheProfile([[0, -0.24 * S], [0.13 * S, -0.24 * S], [0.145 * S, -0.20 * S], [0.145 * S, 0.20 * S], [0.13 * S, 0.24 * S], [0, 0.24 * S]], 12);
    fuelDrumGeo.rotateZ(Math.PI * 0.5);
    const fuelDrum = makeMesh('rear_fuel_drum', fuelDrumGeo, matArmorAlt);
    fuelDrum.position.set(0.32 * S, L.hullTopY + 0.13 * S, -L.hullHalfL * 0.82);
    chassisPivot.add(fuelDrum);
    fuelDrumGeo.dispose();

    const strapGeo = new THREE.TorusGeometry(0.148 * S, 0.014 * S, 6, 12);
    strapGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-0.12 * S, 0.12 * S]) {
        const strap = makeMesh(`fuel_drum_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
        strap.position.set(0.32 * S + sx, L.hullTopY + 0.13 * S, -L.hullHalfL * 0.82);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    const rearCrate = makeMesh('rear_stowage_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.20 * S, 0.26 * S, 0.018 * S, 2, 2.4)), matTrim);
    rearCrate.position.set(-0.34 * S, L.hullTopY + 0.095 * S, -L.hullHalfL * 0.82);
    chassisPivot.add(rearCrate);

    const turretRingGeo = makeLatheProfile([[0, -0.02 * S], [L.rTurretRing, -0.02 * S], [L.rTurretRing * 0.96, 0.06 * S], [0, 0.06 * S]], 18);
    const turretRing = makeMesh('turret_slew_ring', turretRingGeo, matTrim);
    turretRing.position.set(0, L.turretBaseY - 0.02 * S, L.turretZ);
    chassisPivot.add(turretRing);
    turretRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY + 0.02 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretProfile = [
        [-L.turretLen * 0.54, 0.0],
        [L.turretLen * 0.44, 0.0],
        [L.turretLen * 0.52, L.turretH * 0.46],
        [L.turretLen * 0.28, L.turretH],
        [-L.turretLen * 0.46, L.turretH * 0.94],
        [-L.turretLen * 0.58, L.turretH * 0.42]
    ];
    const turretGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(turretProfile, L.turretW, 0.05 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const turretShell = markNamedPart(makeMesh('turret_main_armor', turretGeo, matArmor));
    turretPivot.add(turretShell);
    turretGeo.dispose();

    const turretRoofPlate = makeMesh('turret_roof_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.84, 0.055 * S, L.turretLen * 0.66, 0.015 * S, 2, 2.5)), matArmorAlt);
    turretRoofPlate.position.set(0, L.turretH + 0.012 * S, -0.08 * S);
    turretPivot.add(turretRoofPlate);

    const bustleRack = makeMesh('turret_bustle_rack', makeRecessedPanel(L.turretW * 0.86, 0.24 * S, 0.34 * S, 0.032 * S, 0.22 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    bustleRack.position.set(0, L.turretH * 0.58, -L.turretLen * 0.64);
    const bustleAmmo = makeMesh('bustle_ammo_case', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.18 * S, 0.22 * S, 0.016 * S, 2, 2.4)), matArmorAlt);
    bustleAmmo.position.set(0.16 * S, L.turretH * 0.66, -L.turretLen * 0.64);
    turretPivot.add(bustleRack, bustleAmmo);

    const cupolaRingGeo = makeLatheProfile([[0, -0.02 * S], [0.24 * S, -0.02 * S], [0.22 * S, 0.11 * S], [0, 0.11 * S]], 14);
    const cupolaRing = makeMesh('commander_cupola_ring', cupolaRingGeo, matTrim);
    cupolaRing.position.set(-0.26 * S, L.turretH + 0.02 * S, -0.14 * S);
    turretPivot.add(cupolaRing);
    cupolaRingGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', turretPivot, [-0.26 * S, L.turretH + 0.13 * S, -0.35 * S], {
        role: 'hatch_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const hatchGeo = makeLatheProfile([[0, 0], [0.21 * S, 0], [0.19 * S, 0.055 * S], [0, 0.055 * S]], 14);
    const hatchLid = makeMesh('commander_hatch_lid', hatchGeo, matArmor);
    hatchLid.position.set(0, 0, 0.21 * S);
    const hatchHandle = makeMesh('commander_hatch_handle', makeRoundedBox(0.12 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.4), matBrass);
    hatchHandle.position.set(0, 0.068 * S, 0.30 * S);
    hatchOffset.add(hatchLid, hatchHandle);
    hatchGeo.dispose();

    const opticBox = makeMesh('turret_optic_housing', makeRecessedPanel(0.26 * S, 0.20 * S, 0.28 * S, 0.026 * S, 0.05 * S, 0.012 * S), matTrim);
    opticBox.position.set(0.32 * S, L.turretH + 0.12 * S, 0.22 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.18 * S, 0.11 * S, 0.026 * S, 0.008 * S, 1, 2.6), matOptic, false);
    opticLens.position.set(0.32 * S, L.turretH + 0.12 * S, 0.22 * S + 0.128 * S);
    turretPivot.add(opticBox, opticLens);

    const smokeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.20 * S], [0, 0.20 * S]], 8);
    smokeGeo.rotateX(Math.PI * 0.5);
    for (let si = 0; si < 3; si++) {
        const tube = makeMesh(`smoke_discharger_${si}`, smokeGeo, matGunMetal);
        tube.position.set(L.turretW * 0.52, L.turretH * 0.56 + (si - 1) * 0.055 * S, 0.18 * S - si * 0.06 * S);
        tube.rotation.set(-0.34, 0.36 + si * 0.12, 0);
        turretPivot.add(tube);
    }
    smokeGeo.dispose();

    const antBase = makeMesh('whip_antenna_base', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
    antBase.position.set(L.turretW * 0.40, L.turretH + 0.06 * S, -L.turretLen * 0.44);
    const antRodGeo = makeTaperedTube([[0, 0, 0], [0.02 * S, 0.56 * S, -0.06 * S], [0.05 * S, 1.12 * S, -0.18 * S]], [0.016 * S, 0.011 * S, 0.005 * S], 10, 6);
    const antRod = makeMesh('whip_antenna_rod', antRodGeo, matGunMetal);
    antRod.position.set(L.turretW * 0.40, L.turretH + 0.10 * S, -L.turretLen * 0.44);
    turretPivot.add(antBase, antRod);
    antRodGeo.dispose();

    if (hasReconRadar) {
        const radarMastPivot = markNamedPart(mountPivotAtLocal('radar_mast_pivot', turretPivot, [-L.turretW * 0.34, L.turretH + 0.02 * S, -L.turretLen * 0.40], {
            role: 'radar_deploy', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
        }));
        const mastOffset = makeOffsetGroup(radarMastPivot, 'radar_mast_offset', { rot: [-(1 - openAmount) * 0.65, 0, 0] });
        const mastArm = makeMesh('radar_mast_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.44 * S, 0.10 * S, 0.015 * S, 2, 2.4)), matTrim);
        mastArm.position.set(0, 0.21 * S, 0);
        mastOffset.add(mastArm);

        const radarDishPivot = markNamedPart(mountPivotAtLocal('radar_dish_pivot', mastOffset, [0, 0.43 * S, 0], {
            role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const dishHub = makeMesh('radar_dish_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.14 * S, 0.015 * S, 2, 2.4)), matGunMetal);
        const dishFrame = makeMesh('radar_dish_frame', makeRecessedPanel(0.66 * S, 0.22 * S, 0.08 * S, 0.024 * S, 0.032 * S, 0.01 * S), matArmorAlt);
        dishFrame.position.set(0, 0.09 * S, 0.05 * S);
        const dishBar = makeMesh('radar_dish_emitter', makeRoundedBox(0.56 * S, 0.045 * S, 0.024 * S, 0.006 * S, 1, 2.4), matOptic, false);
        dishBar.position.set(0, 0.09 * S, 0.082 * S);
        radarDishPivot.add(dishHub, dishFrame, dishBar);

        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`turret_sensor_pod_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.42 * S, 0.018 * S, 2, 2.4)), matArmorAlt);
            pod.position.set(sgn * (L.turretW * 0.54), L.turretH * 0.52, -0.22 * S);
            turretPivot.add(pod);
        }
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.barrelLocalY, L.mantletZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    }));
    const mantlet = makeMesh('gun_mantlet', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matArmorAlt);
    const coaxGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.42 * S], [0, 0.42 * S]], 8);
    coaxGeo.rotateX(Math.PI * 0.5);
    const coaxMg = makeMesh('coax_mg_barrel', coaxGeo, matGunMetal);
    coaxMg.position.set(-0.20 * S, 0.03 * S, 0.14 * S);
    barrelPitchPivot.add(mantlet, coaxMg);
    coaxGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.092 * S, 0],
        [0.088 * S, 0.34 * S],
        [0.068 * S, 0.38 * S],
        [0.064 * S, 0.72 * S],
        [0.095 * S, 0.76 * S],
        [0.095 * S, 1.06 * S],
        [0.056 * S, 1.10 * S],
        [0.048 * S, L.barrelLen - 0.22 * S],
        [0.072 * S, L.barrelLen - 0.20 * S],
        [0.072 * S, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('main_recon_cannon', barrelGeo, matGunMetal));
    const muzzleCollar = makeMesh('muzzle_brake_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.20 * S, 0.018 * S, 2, 2.4)), matTrim);
    muzzleCollar.position.set(0, 0, L.barrelLen - 0.10 * S);
    recoilPivot.add(mainBarrel, muzzleCollar);
    barrelGeo.dispose();

    mountSurfaceDecal('turret_decal_l', turretShell, decalStencilMat, [0.56 * S, 0.28 * S], { face: '+x', surfaceOffset: 0.005, offsetUV: [0.06 * S, 0.02 * S], conformToSurface: 'auto', parent: turretPivot });
    mountSurfaceDecal('turret_decal_r', turretShell, decalStencilMat, [0.56 * S, 0.28 * S], { face: '-x', surfaceOffset: 0.005, offsetUV: [-0.06 * S, 0.02 * S], conformToSurface: 'auto', parent: turretPivot });

    addSocket('driver_seat', chassisPivot, [0, L.groundClearance + 0.38 * S, L.hullHalfL * 0.44], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turretPivot, [-0.26 * S, L.turretH + 0.14 * S, 0.12 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addCollider({
        name: 'col_tank_hull', type: 'box', parentNode: chassisPivot,
        center: [0, (L.groundClearance + L.hullTopY) * 0.5, 0],
        halfExtents: [L.trackOffsetX + L.trackW * 0.5 + 0.06 * S, (L.hullTopY - L.groundClearance) * 0.5 + 0.12 * S, L.hullHalfL + 0.04 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tank_turret', type: 'box', parentNode: turretPivot,
        center: [0, L.turretH * 0.5, -0.06 * S],
        halfExtents: [L.turretW * 0.55, L.turretH * 0.56, L.turretLen * 0.58],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tank_barrel', type: 'capsule', parentNode: barrelPitchPivot,
        center: [0, 0, L.barrelLen * 0.5],
        radius: 0.11 * S, height: L.barrelLen, axis: 'z',
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}