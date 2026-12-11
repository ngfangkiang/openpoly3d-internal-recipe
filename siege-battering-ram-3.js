// Asset: siege_battering_ram | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Wheeled medieval siege battering ram with pitched armored timber roof, 4 iron-rimmed spoked wheels, and swinging ram-head pendulum.
// Rig: wheeled_vehicle (chassis_pivot -> steer/wheel pivots + ram_swing_pivot) | Sockets: driver_seat, turret_muzzle

export const meta = {
    id: 'siege_battering_ram',
    name: 'Siege Battering Ram',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_breach', 'swinging_ram'],
    sceneTags: ['siege', 'medieval', 'battering_ram', 'vehicle', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_vanguard', 'ember_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.2 },
        hasSideShields: { type: 'boolean', group: 'structure', default: true },
        ramSwing: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Siege', values: { colorway: 'royal_oak', accentColor: '', frameLength: 4.2, hasSideShields: true, ramSwing: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Vanguard Ram', values: { colorway: 'iron_vanguard', accentColor: '', frameLength: 3.6, hasSideShields: false, ramSwing: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Breacher Strike', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', frameLength: 4.8, hasSideShields: true, ramSwing: 0.75, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ember Raid', values: { colorway: 'ember_raider', accentColor: '#FF7A1A', frameLength: 4.4, hasSideShields: true, ramSwing: -0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Iron Ram', values: { colorway: 'iron_vanguard', accentColor: '#2F6FD6', frameLength: 4.0, hasSideShields: false, ramSwing: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_trebuchet_catapult', 'medieval_fortress_gatehouse', 'wheeled_siege_tower', 'armored_supply_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeTaperedTube, makeSubdividedSheet, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_vanguard', 'ember_raider'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 3.6, 4.8, 4.2);
    const hasSideShields = options.hasSideShields !== undefined ? Boolean(options.hasSideShields) : true;
    const ramSwing = clamp(options.ramSwing, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasSideShields, ramSwing, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9A683D', woodDark: '#5E3C20', iron: '#3B424C', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', ember: '#FF9E2C' },
        iron_vanguard: { wood: '#7E6E5D', woodDark: '#44403B', iron: '#49525E', brass: '#B88B4A', cloth: '#2F6FD6', leather: '#3F342C', ember: '#00E5FF' },
        ember_raider: { wood: '#6E442A', woodDark: '#3B2618', iron: '#2E333B', brass: '#C97A40', cloth: '#D94E28', leather: '#472B1B', ember: '#FF7A1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const lenM = frameLength * S;
    const L = strictLayout({
        S,
        length: lenM,
        frameW: 1.96 * S,
        railX: 0.78 * S,
        railW: 0.22 * S,
        railH: 0.24 * S,
        rWheel: 0.56 * S,
        tireW: 0.22 * S,
        trackHalfW: 1.14 * S,
        frontAxleZ: lenM * 0.30,
        rearAxleZ: -lenM * 0.30,
        deckY: 0.68 * S,
        postX: 0.80 * S,
        postW: 0.18 * S,
        eaveY: 1.88 * S,
        ridgeY: 2.86 * S,
        roofW: 2.66 * S,
        roofPitchH: 1.04 * S,
        roofD: lenM * 1.02,
        roofThick: 0.14 * S,
        roofSag: 0.06 * S,
        ramPivotY: 2.66 * S,
        chainLen: 1.34 * S,
        ramLen: lenM * 0.96,
        rRam: 0.23 * S,
        ramSwingRad: -ramSwing * (22 * Math.PI / 180),
        hasSideShields
    });

    const matWood = makeMat('mat_ram_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_ram_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_ram_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle' });
    const matBrass = makeMat('mat_ram_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCloth = makeMat('mat_ram_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_ram_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matWheelWood = makeMat('mat_ram_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_ram_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_ram_glass', 'glass_clear', { color: '#FFE4A8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.55, side: THREE.FrontSide, depthWrite: false });
    const matEmber = makeMat('mat_ram_ember', 'emissive_core', {
        color: emberHex, roughness: 0.18, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32, nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ram_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.woodDark
        });
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.18 });

    const matShieldDecal = makeCanvasDecal('mat_ram_shield_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cloth;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, h * 0.40, w, h * 0.20);
        ctx.fillRect(w * 0.42, 0, w * 0.16, h);
        ctx.strokeStyle = pal.woodDark;
        ctx.lineWidth = 18;
        ctx.strokeRect(18, 18, w - 36, h - 36);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ram_wood) matByName.mat_ram_wood.color.set(p.wood);
        if (matByName.mat_ram_wheel_wood) matByName.mat_ram_wheel_wood.color.set(p.wood);
        if (matByName.mat_ram_wood_dark) matByName.mat_ram_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ram_iron) matByName.mat_ram_iron.color.set(p.iron);
        if (matByName.mat_ram_wheel_iron) matByName.mat_ram_wheel_iron.color.set(p.iron);
        if (matByName.mat_ram_brass) matByName.mat_ram_brass.color.set(p.brass);
        if (matByName.mat_ram_cloth) matByName.mat_ram_cloth.color.set(p.cloth);
        if (matByName.mat_ram_leather) matByName.mat_ram_leather.color.set(p.leather);
        if (matByName.mat_ram_ember) {
            matByName.mat_ram_ember.color.set(ex);
            setDayEmissive(matByName.mat_ram_ember, ex, 0.32);
            setNightEmissive(matByName.mat_ram_ember, ex, 1.65);
        }
    });

    // ---- 1. Single-Root Vehicle Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.length * 0.94, 0.024 * S, 2, 2.4));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, railGeo, matWoodDark);
        rail.position.set(sgn * L.railX, L.deckY, 0);
        chassisPivot.add(rail);

        const capF = makeMesh(`prow_iron_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.03 * S, L.railH + 0.03 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matIron);
        capF.position.set(sgn * L.railX, L.deckY, L.length * 0.47);
        const capR = makeMesh(`rear_iron_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.03 * S, L.railH + 0.03 * S, 0.20 * S, 0.02 * S, 2, 2.5)), matIron);
        capR.position.set(sgn * L.railX, L.deckY, -L.length * 0.47);
        const pushHandle = makeMesh(`rear_push_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.48 * S, 0.018 * S, 2, 2.4)), matWood);
        pushHandle.position.set(sgn * L.railX, L.deckY + 0.08 * S, -L.length * 0.47 - 0.20 * S);
        pushHandle.rotation.x = 0.20;
        chassisPivot.add(capF, capR, pushHandle);

        if (idx === 0) {
            const rearPushBar = makeMesh('rear_push_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2 + 0.18 * S, 0.08 * S, 0.08 * S, 0.02 * S, 2, 2.4)), matIron);
            rearPushBar.position.set(0, L.deckY + 0.13 * S, -L.length * 0.47 - 0.40 * S);
            chassisPivot.add(rearPushBar);
        }
    }
    railGeo.dispose();

    const crossZs = [-L.length * 0.40, -L.length * 0.14, L.length * 0.14, L.length * 0.40];
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2 - 0.04 * S, 0.18 * S, 0.20 * S, 0.02 * S, 2, 2.4));
    for (const [i, cz] of crossZs.entries()) {
        const beam = makeMesh(`chassis_crossbeam_${i}`, crossGeo, matWoodDark);
        beam.position.set(0, L.deckY - 0.02 * S, cz);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    const plankCount = 7;
    const plankSpanZ = L.length * 0.78;
    const plankStep = plankSpanZ / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railX * 2 - L.railW + 0.04 * S, 0.065 * S, plankStep * 0.86, 0.012 * S, 2, 2.4));
    for (let i = 0; i < plankCount; i++) {
        const pz = -plankSpanZ * 0.5 + plankStep * (i + 0.5);
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, matWood);
        plank.position.set(0, L.deckY + L.railH * 0.5 + 0.022 * S, pz);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // ---- 2. Timber Superstructure, A-Frame Trusses & Pitched Armored Roof ----
    const postZs = [-L.length * 0.38, 0, L.length * 0.38];
    const postH = L.eaveY - (L.deckY + L.railH * 0.35);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.02 * S, 2, 2.4));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.16 * S, L.postW + 0.032 * S, 0.014 * S, 2, 2.5));

    for (const [pi, pz] of postZs.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`stanchion_${pi}_${tag}`, postGeo, matWood);
            post.position.set(sgn * L.postX, L.deckY + L.railH * 0.35 + postH * 0.5, pz);
            chassisPivot.add(post);

            const bBot = makeMesh(`stanchion_collar_bot_${pi}_${tag}`, bracketGeo, matIron);
            bBot.position.set(sgn * L.postX, L.deckY + L.railH * 0.5 + 0.06 * S, pz);
            const bTop = makeMesh(`stanchion_collar_top_${pi}_${tag}`, bracketGeo, matIron);
            bTop.position.set(sgn * L.postX, L.eaveY - 0.06 * S, pz);
            chassisPivot.add(bBot, bTop);

            makeStrutBetween(
                `roof_rafter_${pi}_${tag}`,
                [sgn * L.postX, L.eaveY, pz],
                [0, L.ridgeY, pz],
                0.085 * S, matWoodDark, { embed: 0.04 * S, parent: chassisPivot }
            );
        }
        if (pi !== 1) {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const braceDir = pi === 0 ? 1 : -1;
                makeStrutBetween(
                    `knee_brace_${pi}_${tag}`,
                    [sgn * L.postX, L.eaveY - 0.42 * S, pz],
                    [sgn * L.postX, L.eaveY - 0.04 * S, pz + braceDir * 0.46 * S],
                    0.055 * S, matWoodDark, { embed: 0.03 * S, parent: chassisPivot }
                );
            }
        }
    }
    postGeo.dispose();
    bracketGeo.dispose();

    const eaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, L.length * 0.94, 0.02 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const eave = makeMesh(`eave_beam_${sgn > 0 ? 'l' : 'r'}`, eaveGeo, matWoodDark);
        eave.position.set(sgn * L.postX, L.eaveY, 0);
        chassisPivot.add(eave);
    }
    eaveGeo.dispose();

    const ridgeBeam = makeMesh('roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, L.roofD * 0.98, 0.024 * S, 2, 2.4)), matWoodDark);
    ridgeBeam.position.set(0, L.ridgeY - 0.06 * S, 0);
    chassisPivot.add(ridgeBeam);

    const roofBaseY = L.eaveY + 0.04 * S;
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
    const roofMesh = markNamedPart(makeMesh('siege_armored_roof', roofGeo, matWood));
    roofMesh.position.set(0, roofBaseY, 0);
    chassisPivot.add(roofMesh);
    roofGeo.dispose();

    const ridgePeakY = roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z');
    const ridgeCap = makeMesh('roof_iron_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, L.roofD + 0.06 * S, 0.025 * S, 2, 2.5)), matIron);
    ridgeCap.position.set(0, ridgePeakY + 0.04 * S, 0);
    chassisPivot.add(ridgeCap);

    const ribZs = [-L.roofD * 0.36, 0, L.roofD * 0.36];
    for (const [ri, rz] of ribZs.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const frac = k / 6;
                const rx = sgn * (L.roofW * 0.49 * frac);
                const ry = roofBaseY + evalFlaredRoofY(rx, rz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z') + 0.045 * S;
                pts.push([rx, ry, rz]);
            }
            const ribGeo = makeTaperedTube(pts, 0.036 * S, 10, 6, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] });
            chassisPivot.add(makeMesh(`roof_iron_rib_${ri}_${tag}`, ribGeo, matIron));
            ribGeo.dispose();
        }
    }

    // Front & rear triangular gable aprons under roof peak (high enough to clear swinging ram)
    const gableHalfW = L.postX + 0.08 * S;
    const gableBotY = L.eaveY + 0.08 * S;
    const gableTopY = ridgePeakY - 0.06 * S;
    const gablePts = [[-gableHalfW, gableBotY], [gableHalfW, gableBotY], [0, gableTopY]];
    const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.016 * S, { axis: 'z', bevelSegments: 2 });
    const frontGable = makeMesh('front_gable_apron', gableGeo, matWoodDark);
    frontGable.position.set(0, 0, L.length * 0.42);
    const rearGable = makeMesh('rear_gable_apron', gableGeo, matWoodDark);
    rearGable.position.set(0, 0, -L.length * 0.42);
    chassisPivot.add(frontGable, rearGable);
    gableGeo.dispose();

    // Front heraldic brow shield + 512px crest decal
    const browShield = makeMesh('front_heraldic_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.56 * S, 0.09 * S, 0.02 * S, 2, 2.5, 1.12)), matIron);
    browShield.position.set(0, gableBotY + 0.34 * S, L.length * 0.42 + 0.09 * S);
    chassisPivot.add(browShield);
    mountSurfaceDecal('front_heraldic_decal', browShield, matCrestDecal, [0.56 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.005 });

    // ---- 3. Swinging Battering Ram Pendulum (ram_swing_pivot -> ram_swing_offset) ----
    const ramSwingPivot = markNamedPart(mountPivotAtLocal('ram_swing_pivot', chassisPivot, [0, L.ramPivotY, 0], {
        role: 'siege_ram_pendulum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const ramSwingOffset = makeOffsetGroup(ramSwingPivot, 'ram_swing_offset', { rot: [L.ramSwingRad, 0, 0] });

    const ramLocalY = -L.chainLen;
    const ramHalfL = L.ramLen * 0.5;
    const ramLogGeo = makeLatheProfile([
        [0, -ramHalfL],
        [L.rRam * 0.78, -ramHalfL],
        [L.rRam * 0.86, -ramHalfL + 0.14 * S],
        [L.rRam * 0.96, 0],
        [L.rRam * 1.08, ramHalfL - 0.16 * S],
        [L.rRam * 1.02, ramHalfL],
        [0, ramHalfL]
    ], 14);
    ramLogGeo.rotateX(Math.PI * 0.5);
    const ramLog = markNamedPart(makeMesh('ram_oak_beam', ramLogGeo, matWood));
    ramLog.position.set(0, ramLocalY, 0);
    ramSwingOffset.add(ramLog);
    ramLogGeo.dispose();

    const hoopZs = [-ramHalfL * 0.68, -ramHalfL * 0.24, ramHalfL * 0.24, ramHalfL * 0.68];
    const hoopGeo = new THREE.TorusGeometry(L.rRam * 1.01, 0.032 * S, 6, 16);
    for (const [hi, hz] of hoopZs.entries()) {
        const hoop = makeMesh(`ram_iron_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(0, ramLocalY, hz);
        ramSwingOffset.add(hoop);
    }
    hoopGeo.dispose();

    // Sculpted Forged-Iron Ram Head Cap on +Z Nose
    const headBaseZ = ramHalfL - 0.06 * S;
    const ramCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rRam * 1.16, 0],
        [L.rRam * 1.24, 0.18 * S],
        [L.rRam * 1.12, 0.36 * S],
        [0, 0.36 * S]
    ], 12);
    ramCollarGeo.rotateX(Math.PI * 0.5);
    const ramCollar = markNamedPart(makeMesh('ram_head_collar', ramCollarGeo, matIron));
    ramCollar.position.set(0, ramLocalY, headBaseZ - 0.08 * S);
    ramSwingOffset.add(ramCollar);
    ramCollarGeo.dispose();

    const ramSkull = makeMesh('ram_head_skull', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.44 * S, 0.075 * S, 2, 2.3, 0.88)), matIron);
    ramSkull.position.set(0, ramLocalY + 0.02 * S, headBaseZ + 0.24 * S);
    const ramSnout = makeMesh('ram_head_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.26 * S, 0.28 * S, 0.055 * S, 2, 2.3, 0.82)), matBrass);
    ramSnout.position.set(0, ramLocalY - 0.05 * S, headBaseZ + 0.46 * S);
    const ramBrow = makeMesh('ram_head_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.14 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matBrass);
    ramBrow.position.set(0, ramLocalY + 0.18 * S, headBaseZ + 0.34 * S);
    ramBrow.rotation.x = 0.25;
    ramSwingOffset.add(ramSkull, ramSnout, ramBrow);

    // Sweeping Curled Ram Horns + Glowing Ember Eyes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hornPts = [
            [sgn * 0.18 * S, ramLocalY + 0.16 * S, headBaseZ + 0.26 * S],
            [sgn * 0.38 * S, ramLocalY + 0.26 * S, headBaseZ + 0.12 * S],
            [sgn * 0.48 * S, ramLocalY + 0.10 * S, headBaseZ - 0.06 * S],
            [sgn * 0.44 * S, ramLocalY - 0.14 * S, headBaseZ + 0.02 * S],
            [sgn * 0.34 * S, ramLocalY - 0.12 * S, headBaseZ + 0.22 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.085 * S, 0.075 * S, 0.060 * S, 0.044 * S, 0.022 * S], 14, 8);
        ramSwingOffset.add(makeMesh(`ram_horn_${tag}`, hornGeo, matBrass));
        hornGeo.dispose();

        const eye = makeMesh(`ram_ember_eye_${tag}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.06 * S, 0.018 * S, 1, 2.5), matEmber, false);
        eye.position.set(sgn * 0.19 * S, ramLocalY + 0.06 * S, headBaseZ + 0.42 * S);
        ramSwingOffset.add(eye);
    }

    // Rear pull-bar on -Z end of ram log
    const ramTailBar = makeMesh('ram_rear_pullbar', bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.075 * S, 0.075 * S, 0.018 * S, 2, 2.4)), matIron);
    ramTailBar.position.set(0, ramLocalY, -ramHalfL - 0.03 * S);
    ramSwingOffset.add(ramTailBar);

    // Suspension Chains (front & rear pairs)
    const chainZs = [-ramHalfL * 0.48, ramHalfL * 0.48];
    const shackleGeo = new THREE.TorusGeometry(0.075 * S, 0.022 * S, 6, 12);
    for (const [ci, cz] of chainZs.entries()) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `ram_chain_${ci}_${tag}`,
                [sgn * 0.09 * S, 0.02 * S, cz],
                [sgn * (L.rRam * 0.85), ramLocalY + L.rRam * 0.55, cz],
                0.028 * S, matIron, { embed: 0.03 * S, parent: ramSwingOffset }
            );
            const topRing = makeMesh(`chain_shackle_top_${ci}_${tag}`, shackleGeo, matBrass);
            topRing.position.set(sgn * 0.09 * S, -0.02 * S, cz);
            topRing.rotation.y = Math.PI * 0.5;
            const botRing = makeMesh(`chain_shackle_bot_${ci}_${tag}`, shackleGeo, matBrass);
            botRing.position.set(sgn * (L.rRam * 0.85), ramLocalY + L.rRam * 0.62, cz);
            ramSwingOffset.add(topRing, botRing);
        }
    }
    shackleGeo.dispose();

    // ---- 4. 4 Heavy Iron-Rimmed Wooden Siege Wheels (Radial-X AO) ----
    const rHub = 0.14 * S;
    const ironBandGeo = makeLatheProfile([
        [L.rWheel - 0.045 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.5],
        [L.rWheel, L.tireW * 0.5],
        [L.rWheel - 0.045 * S, L.tireW * 0.5],
        [L.rWheel - 0.045 * S, -L.tireW * 0.5]
    ], 20);
    ironBandGeo.rotateZ(Math.PI * 0.5);

    const woodFelloeGeo = makeLatheProfile([
        [L.rWheel - 0.15 * S, -L.tireW * 0.44],
        [L.rWheel - 0.04 * S, -L.tireW * 0.44],
        [L.rWheel - 0.04 * S, L.tireW * 0.44],
        [L.rWheel - 0.15 * S, L.tireW * 0.44],
        [L.rWheel - 0.15 * S, -L.tireW * 0.44]
    ], 18);
    woodFelloeGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -L.tireW * 0.66],
        [rHub * 0.85, -L.tireW * 0.66],
        [rHub, -L.tireW * 0.45],
        [rHub, L.tireW * 0.45],
        [rHub * 0.85, L.tireW * 0.66],
        [0, L.tireW * 0.66]
    ], 12);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, 0], [rHub * 0.62, 0], [rHub * 0.55, 0.07 * S], [0, 0.09 * S]
    ], 10);
    hubCapGeo.rotateZ(-Math.PI * 0.5);

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tireW * 0.46, (L.rWheel - 0.10 * S) * 2, 0.078 * S, 0.012 * S, 1, 2.4));

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.088 * S, matWoodDark, { embed: 0.04 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`axle_hanger_${axleTag}${side}`, [sgn * L.railX, L.rWheel, zPos], [sgn * L.railX, L.deckY, zPos], 0.065 * S, matIron, { embed: 0.04 * S, parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(
                makeMesh(`wheel_tire_${axleTag}${side}`, ironBandGeo, matWheelIron),
                makeMesh(`wheel_felloe_${axleTag}${side}`, woodFelloeGeo, matWheelWood),
                makeMesh(`wheel_hub_${axleTag}${side}`, wheelHubGeo, matWheelWood)
            );
            const cap = makeMesh(`wheel_cap_${axleTag}${side}`, hubCapGeo, matWheelIron);
            cap.position.set(sgn * (L.tireW * 0.64), 0, 0);
            if (sgn < 0) cap.rotation.y = Math.PI;
            wPivot.add(cap);

            for (let k = 0; k < 4; k++) {
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                sp.rotation.x = (k * Math.PI) / 4;
                wPivot.add(sp);
            }
        }
    }
    ironBandGeo.dispose();
    woodFelloeGeo.dispose();
    wheelHubGeo.dispose();
    hubCapGeo.dispose();
    spokeGeo.dispose();

    // ---- 5. Structure Knob: Side Pavise Shields (hasSideShields) ----
    if (L.hasSideShields) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.72 * S, 0.56 * S, 0.018 * S, 2, 2.4, 0.88));
        const bossGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.085 * S, 0.03 * S], [0, 0.055 * S]], 10);
        const shieldZs = [-L.length * 0.28, 0, L.length * 0.28];

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [si, sz] of shieldZs.entries()) {
                const sh = makeMesh(`pavise_shield_${tag}_${si}`, shieldGeo, matWood);
                sh.position.set(sgn * (L.postX + 0.16 * S), L.eaveY - 0.34 * S, sz);
                sh.rotation.z = -sgn * 0.14;
                chassisPivot.add(sh);

                const boss = makeMesh(`pavise_boss_${tag}_${si}`, bossGeo, matBrass);
                boss.position.set(sgn * 0.04 * S, 0, 0);
                boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                sh.add(boss);

                mountSurfaceDecal(`pavise_decal_${tag}_${si}`, sh, matShieldDecal, [0.42 * S, 0.56 * S], {
                    face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005
                });
            }
        }
        shieldGeo.dispose();
        bossGeo.dispose();
    }

    // ---- 6. Hero Asymmetric Storytelling Accents (Banner + Lantern + Brazier) ----
    // Rear-Left (+X, -Z) Battle Standard Banner
    const bannerX = L.postX;
    const bannerZ = -L.length * 0.38;
    const poleH = 1.65 * S;
    const pole = makeMesh('battle_standard_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, poleH, 0.065 * S, 0.018 * S, 2, 2.4)), matWoodDark);
    pole.position.set(bannerX, L.eaveY + poleH * 0.45, bannerZ);
    const finial = makeMesh('battle_standard_finial', makeRoundedBox(0.11 * S, 0.18 * S, 0.11 * S, 0.025 * S, 2, 2.5, 0.65), matBrass);
    finial.position.set(bannerX, L.eaveY + poleH * 0.96, bannerZ);
    const bannerGeo = makeSubdividedSheet(0.56 * S, 0.92 * S, 0.016 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: -0.14 * S, pleatAmp: 0.032 * S, pleatCount: 2, centered: false
    });
    const bannerCloth = makeMesh('battle_standard_cloth', bannerGeo, matCloth);
    bannerCloth.receiveShadow = false;
    bannerCloth.position.set(bannerX, L.eaveY + poleH * 0.88, bannerZ - 0.03 * S);
    bannerCloth.rotation.y = Math.PI * 0.5;
    chassisPivot.add(pole, finial, bannerCloth);
    bannerGeo.dispose();

    // Front-Right (-X, +Z) Hanging Iron Siege Lantern
    const lanX = -L.postX - 0.24 * S;
    const lanY = L.eaveY - 0.36 * S;
    const lanZ = L.length * 0.38 + 0.16 * S;
    makeStrutBetween('lantern_bracket_arm', [-L.postX, L.eaveY - 0.12 * S, L.length * 0.38], [lanX, lanY + 0.22 * S, lanZ], 0.026 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
    const lanCap = makeMesh('siege_lantern_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.08 * S, 0.20 * S, 0.02 * S, 2, 2.5, 0.65)), matIron);
    lanCap.position.set(lanX, lanY + 0.16 * S, lanZ);
    const lanBase = makeMesh('siege_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matIron);
    lanBase.position.set(lanX, lanY - 0.12 * S, lanZ);
    const lanGlass = makeMesh('siege_lantern_glass', makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.02 * S, 1, 2.4), matGlass, false);
    lanGlass.position.set(lanX, lanY + 0.02 * S, lanZ);
    const lanCore = makeMesh('siege_lantern_ember', makeRoundedBox(0.08 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5), matEmber, false);
    lanCore.position.set(lanX, lanY + 0.02 * S, lanZ);
    chassisPivot.add(lanCap, lanBase, lanGlass, lanCore);

    // Rear-Right (-X, -Z) Pitch Brazier Pot on Deck
    const brzX = -L.railX + 0.26 * S;
    const brzY = L.deckY + L.railH * 0.5 + 0.26 * S;
    const brzZ = -L.length * 0.36;
    const brazierGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.18 * S, 0.16 * S], [0.21 * S, 0.26 * S], [0.17 * S, 0.26 * S], [0, 0.12 * S]], 10);
    const brazierPot = makeMesh('rear_pitch_brazier', brazierGeo, matIron);
    brazierPot.position.set(brzX, brzY - 0.20 * S, brzZ);
    const brazierCoal = makeMesh('rear_brazier_coals', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.04 * S, 1, 2.3), matEmber, false);
    brazierCoal.position.set(brzX, brzY + 0.04 * S, brzZ);
    chassisPivot.add(brazierPot, brazierCoal);
    brazierGeo.dispose();

    // ---- 7. Sockets, Colliders & Finalization ----
    addSocket('driver_seat', chassisPivot, [0, L.deckY + L.railH * 0.5 + 0.06 * S, -L.length * 0.32], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', ramSwingOffset, [0, ramLocalY, headBaseZ + 0.62 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_muzzle'] });

    addAutoCollider(chassisPivot, { name: 'col_ram_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(ramSwingOffset, { name: 'col_ram_beam', type: 'box', parentNode: ramSwingOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}