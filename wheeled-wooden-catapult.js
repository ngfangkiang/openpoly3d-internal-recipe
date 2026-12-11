// Asset: wheeled_wooden_catapult | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Wheeled medieval torsion catapult with 4 iron-rimmed spoked wheels, A-frame stanchions, articulated throwing arm, rear windlass, and optional heraldic mantlet shield.

export const meta = {
    id: 'wheeled_wooden_catapult',
    name: 'Wheeled Wooden Catapult',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'siege_artillery', 'articulated_arm'],
    sceneTags: ['medieval', 'catapult', 'siege', 'wooden', 'wheeled', 'artillery', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'ironwood_siege', 'crimson_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 2.85, min: 2.45, max: 3.35, step: 0.15 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        cockAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Siege', values: { colorway: 'royal_oak', accentColor: '', frameLength: 2.85, hasMantletShield: true, cockAmount: 0.45, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Onager', values: { colorway: 'ironwood_siege', accentColor: '', frameLength: 2.45, hasMantletShield: false, cockAmount: 0.15, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Bastion Mangonel', values: { colorway: 'crimson_bastion', accentColor: '', frameLength: 3.35, hasMantletShield: true, cockAmount: 0.85, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Pitch Bombard', values: { colorway: 'ironwood_siege', accentColor: '#FF9E2C', frameLength: 2.95, hasMantletShield: true, cockAmount: 0.70, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshielded Cocked', values: { colorway: 'crimson_bastion', accentColor: '#E63946', frameLength: 2.70, hasMantletShield: false, cockAmount: 1.0, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['medieval_battering_ram', 'siege_boulder_ammo_pile', 'medieval_timber_palisade', 'ironclad_siege_engineer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, inferHeroMechVehicleRoleProfile,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'ironwood_siege', 'crimson_bastion'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 2.45, 3.35, 2.85);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const cockAmount = clamp(options.cockAmount, 0.0, 1.0, 0.45);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasMantletShield, cockAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#5D3B20', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F6FD6', leather: '#5A3A22', rope: '#C9A978', stone: '#7A828E', ember: '#FF9E2C' },
        ironwood_siege: { wood: '#6E4B32', woodDark: '#3C281B', iron: '#2B3038', brass: '#B88342', cloth: '#3B8C5A', leather: '#422A1A', rope: '#B49668', stone: '#656C76', ember: '#FF9E2C' },
        crimson_bastion: { wood: '#8E5236', woodDark: '#4E2B1C', iron: '#4B545E', brass: '#DDA84B', cloth: '#C93B4B', leather: '#523020', rope: '#CDB082', stone: '#7E848C', ember: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const lenScaled = frameLength * S;
    const L = strictLayout({
        S,
        length: lenScaled,
        halfL: lenScaled * 0.5,
        railHalfX: 0.62 * S,
        railW: 0.20 * S,
        railH: 0.22 * S,
        chassisMidY: 0.53 * S,
        deckY: 0.64 * S,
        rWheel: 0.48 * S,
        wheelW: 0.18 * S,
        axleY: 0.48 * S,
        frontAxleZ: lenScaled * 0.34,
        rearAxleZ: -lenScaled * 0.34,
        trackHalfW: 0.89 * S,
        stanchionZ: 0.42 * S,
        crossbarY: 1.62 * S,
        armPivotY: 0.63 * S,
        armPivotZ: 0.16 * S,
        armLen: 2.02 * S,
        rCup: 0.26 * S,
        rBoulder: 0.21 * S,
        winchY: 0.78 * S,
        winchZ: -lenScaled * 0.39,
        rDrum: 0.11 * S,
        rHub: 0.12 * S,
        rCoil: 0.10 * S,
        hasMantletShield
    });

    const matWood = makeMat('mat_catapult_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWoodDark = makeMat('mat_catapult_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matWheelWood = makeMat('mat_catapult_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_catapult_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_catapult_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_catapult_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal' });
    const matLeather = makeMat('mat_catapult_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_catapult_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_catapult_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matStone = makeMat('mat_catapult_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matGlass = makeMat('mat_catapult_glass', 'glass_clear', { color: '#FFF0C8', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matEmber = makeMat('mat_catapult_ember', 'emissive_core', {
        color: emberHex, roughness: 0.18, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25, nightEmissive: emberHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const heraldryDecal = makeCanvasDecal('decal_siege_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = Math.max(8, w * 0.03);
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9);
    }, { width: 512, height: 512, roughness: 0.68, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_catapult_wood) matByName.mat_catapult_wood.color.set(p.wood);
        if (matByName.mat_catapult_wood_dark) matByName.mat_catapult_wood_dark.color.set(p.woodDark);
        if (matByName.mat_catapult_wheel_wood) matByName.mat_catapult_wheel_wood.color.set(p.wood);
        if (matByName.mat_catapult_iron) matByName.mat_catapult_iron.color.set(p.iron);
        if (matByName.mat_catapult_wheel_iron) matByName.mat_catapult_wheel_iron.color.set(p.iron);
        if (matByName.mat_catapult_brass) matByName.mat_catapult_brass.color.set(p.brass);
        if (matByName.mat_catapult_cloth) matByName.mat_catapult_cloth.color.set(p.cloth);
        if (matByName.mat_catapult_ember) {
            matByName.mat_catapult_ember.color.set(ex);
            setDayEmissive(matByName.mat_catapult_ember, ex, 0.25);
            setNightEmissive(matByName.mat_catapult_ember, ex, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Primary Timber Chassis Frame & Crossbeams
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.length, 0.022 * S, 2, 2.4));
    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.024 * S, L.railH + 0.024 * S, 0.14 * S, 0.014 * S, 2, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.022 * S, 8);
    rivetGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`chassis_rail_${tag}`, railGeo, matWood));
        rail.position.set(sgn * L.railHalfX, L.chassisMidY, 0);
        chassisPivot.add(rail);

        for (const zSign of [-1, 1]) {
            const cap = makeMesh(`rail_cap_${tag}_${zSign > 0 ? 'f' : 'r'}`, endCapGeo, matIron);
            cap.position.set(sgn * L.railHalfX, L.chassisMidY, zSign * (L.halfL - 0.06 * S));
            chassisPivot.add(cap);
        }
        for (const zOff of [-L.halfL * 0.72, 0.16 * S, L.halfL * 0.72]) {
            const bolt = makeMesh(`rail_bolt_${tag}_${Math.round((zOff + 5) * 10)}`, rivetGeo, matBrass);
            bolt.position.set(sgn * (L.railHalfX + L.railW * 0.5 + 0.004 * S), L.chassisMidY, zOff);
            chassisPivot.add(bolt);
        }
    }
    railGeo.dispose();
    endCapGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 + L.railW * 0.4, 0.16 * S, 0.22 * S, 0.018 * S, 2, 2.4));
    for (const [idx, zBeam] of [L.halfL - 0.18 * S, L.stanchionZ, -0.34 * S, -L.halfL + 0.18 * S].entries()) {
        const beam = makeMesh(`chassis_crossbeam_${idx}`, crossBeamGeo, matWoodDark);
        beam.position.set(0, L.chassisMidY - 0.02 * S, zBeam);
        chassisPivot.add(beam);
    }
    crossBeamGeo.dispose();

    // Recessed Timber Deck Planks
    const plankCount = 5;
    const plankSpanZ = L.length - 0.62 * S;
    const plankStepZ = plankSpanZ / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const zP = -plankSpanZ * 0.5 + (i + 0.5) * plankStepZ;
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfX * 2 - L.railW * 0.72, 0.065 * S, plankStepZ * 0.86, 0.012 * S, 2, 2.5));
        const plank = makeMesh(`deck_plank_${i}`, pGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(0, L.deckY - 0.028 * S + (rand() - 0.5) * 0.006 * S, zP);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        chassisPivot.add(plank);
        pGeo.dispose();
    }

    // Front Tow Hitch & Forged Ring
    const towBracket = makeMesh('front_tow_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.16 * S, 0.015 * S, 2, 2.5)), matIron);
    towBracket.position.set(0, L.chassisMidY - 0.02 * S, L.halfL + 0.02 * S);
    const towRingGeo = new THREE.TorusGeometry(0.085 * S, 0.022 * S, 8, 16);
    towRingGeo.rotateX(Math.PI * 0.5);
    const towRing = makeMesh('front_tow_ring', towRingGeo, matIron);
    towRing.position.set(0, L.chassisMidY - 0.02 * S, L.halfL + 0.13 * S);
    chassisPivot.add(towBracket, towRing);
    towRingGeo.dispose();

    // 2. Heavy A-Frame Stanchions, Braces & Padded Arrestor Crossbar
    const stanchionH = L.crossbarY - L.chassisMidY + 0.18 * S;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, stanchionH, 0.20 * S, 0.020 * S, 2, 2.4));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.26 * S, 0.014 * S, 2, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, stanchionGeo, matWood));
        post.position.set(sgn * L.railHalfX, L.chassisMidY + stanchionH * 0.5 - 0.04 * S, L.stanchionZ);
        chassisPivot.add(post);

        const baseGusset = makeMesh(`stanchion_gusset_${tag}`, gussetGeo, matIron);
        baseGusset.position.set(sgn * L.railHalfX, L.deckY + 0.08 * S, L.stanchionZ);
        chassisPivot.add(baseGusset);

        makeStrutBetween(
            `brace_front_${tag}`,
            [sgn * L.railHalfX, L.deckY - 0.04 * S, L.halfL - 0.20 * S],
            [sgn * L.railHalfX, L.crossbarY - 0.14 * S, L.stanchionZ + 0.04 * S],
            [0.075 * S, 0.068 * S], matWoodDark, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `brace_rear_${tag}`,
            [sgn * L.railHalfX, L.deckY - 0.04 * S, -L.halfL * 0.48],
            [sgn * L.railHalfX, L.crossbarY - 0.10 * S, L.stanchionZ - 0.04 * S],
            [0.078 * S, 0.070 * S], matWoodDark, { embed: 0.03 * S, radialSeg: 8, parent: chassisPivot }
        );
    }
    stanchionGeo.dispose();
    gussetGeo.dispose();

    const crossbarW = L.railHalfX * 2 + 0.44 * S;
    const crossbar = markNamedPart(makeMesh('arrestor_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(crossbarW, 0.22 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matWood));
    crossbar.position.set(0, L.crossbarY, L.stanchionZ);
    chassisPivot.add(crossbar);

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.25 * S, 0.25 * S, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const collar = makeMesh(`crossbar_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matIron);
        collar.position.set(sgn * L.railHalfX, L.crossbarY, L.stanchionZ);
        chassisPivot.add(collar);
    }
    collarGeo.dispose();

    // Leather Shock Pad on Rear Face of Crossbar
    const shockPad = makeMesh('crossbar_shock_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.11 * S, 0.036 * S, 2, 2.2)), matLeather);
    shockPad.position.set(0, L.crossbarY, L.stanchionZ - 0.13 * S);
    chassisPivot.add(shockPad);
    const padStrapGeo = makeRoundedBox(0.048 * S, 0.255 * S, 0.27 * S, 0.008 * S, 1, 2.5);
    for (const xStrap of [-0.14 * S, 0.14 * S]) {
        const strap = makeMesh(`pad_strap_${xStrap > 0 ? 'l' : 'r'}`, padStrapGeo, matBrass);
        strap.position.set(xStrap, L.crossbarY, L.stanchionZ - 0.03 * S);
        chassisPivot.add(strap);
    }
    padStrapGeo.dispose();

    // 3. Torsion Rope Skein & Tensioning Ratchet Drums
    const skeinGeo = makeLatheProfile([
        [0, -L.railHalfX + 0.04 * S],
        [L.rCoil * 0.92, -L.railHalfX + 0.04 * S],
        [L.rCoil * 1.15, -0.22 * S],
        [L.rCoil * 1.05, 0],
        [L.rCoil * 1.15, 0.22 * S],
        [L.rCoil * 0.92, L.railHalfX - 0.04 * S],
        [0, L.railHalfX - 0.04 * S]
    ], 14);
    skeinGeo.rotateZ(Math.PI * 0.5);
    const torsionSkein = markNamedPart(makeMesh('torsion_rope_skein', skeinGeo, matRope));
    torsionSkein.position.set(0, L.armPivotY, L.armPivotZ);
    chassisPivot.add(torsionSkein);
    skeinGeo.dispose();

    const tensionCapGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0.11 * S, 0.08 * S], [0.06 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const capGeo = tensionCapGeo.clone();
        capGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const cap = makeMesh(`torsion_drum_${sgn > 0 ? 'l' : 'r'}`, capGeo, matIron);
        cap.position.set(sgn * (L.railHalfX + L.railW * 0.5 - 0.01 * S), L.armPivotY, L.armPivotZ);
        chassisPivot.add(cap);
        capGeo.dispose();
    }
    tensionCapGeo.dispose();

    // 4. Articulated Throwing Arm (barrel_pitch_pivot -> arm_offset)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', chassisPivot, [0, L.armPivotY, L.armPivotZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const cockAngleRad = 0.04 - cockAmount * 1.00;
    const armOffset = makeOffsetGroup(barrelPitchPivot, 'arm_offset', { rot: [cockAngleRad, 0, 0] });

    const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.armLen, 0.14 * S, 0.022 * S, 2, 2.3, 0.78));
    const armBeam = markNamedPart(makeMesh('throwing_arm_beam', armBeamGeo, matWood));
    armBeam.position.set(0, L.armLen * 0.5 - 0.12 * S, 0);
    armOffset.add(armBeam);
    armBeamGeo.dispose();

    const armBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.075 * S, 0.155 * S, 0.010 * S, 1, 2.5));
    for (const [idx, yFrac] of [0.22, 0.54, 0.80].entries()) {
        const band = makeMesh(`arm_iron_band_${idx}`, armBandGeo, matIron);
        band.position.set(0, L.armLen * yFrac - 0.10 * S, 0);
        armOffset.add(band);
    }
    armBandGeo.dispose();

    // Pull-Ring on Rear of Throwing Arm
    const pullRingGeo = new THREE.TorusGeometry(0.062 * S, 0.016 * S, 8, 14);
    pullRingGeo.rotateY(Math.PI * 0.5);
    const pullRing = makeMesh('arm_pull_ring', pullRingGeo, matBrass);
    pullRing.position.set(0, L.armLen * 0.76, -0.095 * S);
    armOffset.add(pullRing);
    pullRingGeo.dispose();

    // Sculpted Throwing Spoon / Cup at Arm Tip (oriented facing -Z / up when cocked)
    const cupY = L.armLen - 0.06 * S;
    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rCup * 0.55, 0.01 * S],
        [L.rCup * 0.96, 0.08 * S],
        [L.rCup * 1.04, 0.20 * S],
        [L.rCup * 0.90, 0.22 * S],
        [L.rCup * 0.78, 0.10 * S],
        [0, 0.06 * S]
    ], 16);
    cupGeo.rotateX(-Math.PI * 0.5);
    const throwingCup = markNamedPart(makeMesh('throwing_arm_cup', cupGeo, matWoodDark));
    throwingCup.position.set(0, cupY, -0.04 * S);
    armOffset.add(throwingCup);
    cupGeo.dispose();

    const cupRimGeo = new THREE.TorusGeometry(L.rCup * 0.98, 0.022 * S, 8, 18);
    const cupRim = makeMesh('throwing_cup_rim', cupRimGeo, matIron);
    cupRim.position.set(0, cupY, -0.24 * S);
    armOffset.add(cupRim);
    cupRimGeo.dispose();

    // Seated Siege Boulder + Pitch Ember Cage inside Cup
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.3, seed: 42 })));
    const mainBoulder = markNamedPart(makeMesh('loaded_siege_boulder', boulderGeo, matStone));
    mainBoulder.position.set(0, cupY, -0.20 * S);
    armOffset.add(mainBoulder);
    boulderGeo.dispose();

    const emberCoreGeo = makeSmoothBlob(L.rBoulder * 0.58, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.1, seed: 99 });
    const emberCore = makeMesh('pitch_ember_core', emberCoreGeo, matEmber, false);
    emberCore.position.set(0, cupY + 0.03 * S, -0.28 * S);
    armOffset.add(emberCore);
    emberCoreGeo.dispose();

    // 5. Rear Windlass Winch Assembly (winch_pivot -> winch_offset)
    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisPivot, [0, L.winchY, L.winchZ], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchOffset = makeOffsetGroup(winchPivot, 'winch_offset', { rot: [cockAmount * Math.PI * 1.5, 0, 0] });

    const stanchionWinchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.16 * S, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const wPost = makeMesh(`winch_post_${sgn > 0 ? 'l' : 'r'}`, stanchionWinchGeo, matWoodDark);
        wPost.position.set(sgn * L.railHalfX, L.deckY + 0.12 * S, L.winchZ);
        chassisPivot.add(wPost);
    }
    stanchionWinchGeo.dispose();

    const drumLen = L.railHalfX * 2 + 0.16 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumLen * 0.5], [L.rDrum * 0.72, -drumLen * 0.5], [L.rDrum, -drumLen * 0.44],
        [L.rDrum, drumLen * 0.44], [L.rDrum * 0.72, drumLen * 0.5], [0, drumLen * 0.5]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    winchOffset.add(markNamedPart(makeMesh('winch_drum_barrel', drumGeo, matWoodDark)));
    drumGeo.dispose();

    // Coiled Rope Wraps on Winch Drum
    const wrapGeo = new THREE.TorusGeometry(L.rDrum + 0.022 * S, 0.024 * S, 8, 16);
    wrapGeo.rotateY(Math.PI * 0.5);
    for (let i = -3; i <= 3; i++) {
        const wrap = makeMesh(`winch_rope_wrap_${i + 3}`, wrapGeo, matRope);
        wrap.position.set(i * 0.048 * S, 0, 0);
        winchOffset.add(wrap);
    }
    wrapGeo.dispose();

    // Iron Ratchet Cogwheel (Left) & Asymmetric Crank Handle (Right)
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.21 * S, 0.15 * S, 0.46), 0.045 * S, 0.008 * S, { axis: 'x' }));
    const ratchetCog = makeMesh('winch_ratchet_cog', cogGeo, matIron);
    ratchetCog.position.set(L.railHalfX + 0.12 * S, 0, 0);
    winchOffset.add(ratchetCog);
    cogGeo.dispose();

    const crankArm = makeMesh('winch_crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.34 * S, 0.065 * S, 0.010 * S, 1, 2.5)), matIron);
    crankArm.position.set(-(L.railHalfX + 0.13 * S), 0.13 * S, 0);
    const crankGripGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.01 * S], [0.042 * S, 0.11 * S], [0.032 * S, 0.22 * S], [0, 0.23 * S]], 10);
    crankGripGeo.rotateZ(Math.PI * 0.5);
    const crankGrip = makeMesh('winch_crank_grip', crankGripGeo, matWood);
    crankGrip.position.set(-(L.railHalfX + 0.15 * S), 0.26 * S, 0);
    winchOffset.add(crankArm, crankGrip);
    crankGripGeo.dispose();

    // Locking Pawl on Left Winch Post
    const pawl = makeMesh('winch_locking_pawl', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.06 * S, 0.18 * S, 0.008 * S, 1, 2.5)), matBrass);
    pawl.position.set(L.railHalfX + 0.12 * S, L.winchY + 0.20 * S, L.winchZ + 0.08 * S);
    pawl.rotation.x = 0.28;
    chassisPivot.add(pawl);

    // 6. Hero Asymmetry: Left Side Boulder Rack & Right Side Siege Lantern
    const rackBase = makeMesh('ammo_rack_tray', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.06 * S, 0.72 * S, 0.012 * S, 2, 2.4)), matWoodDark);
    rackBase.position.set(L.railHalfX + 0.18 * S, L.deckY + 0.02 * S, -0.22 * S);
    const rackRail = makeMesh('ammo_rack_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, 0.14 * S, 0.70 * S, 0.008 * S, 1, 2.5)), matIron);
    rackRail.position.set(L.railHalfX + 0.30 * S, L.deckY + 0.11 * S, -0.22 * S);
    chassisPivot.add(rackBase, rackRail);

    const spareBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.145 * S, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.4, seed: 17 })));
    for (const [idx, zB] of [-0.40 * S, -0.04 * S].entries()) {
        const sb = makeMesh(`spare_boulder_${idx}`, spareBoulderGeo, matStone);
        sb.position.set(L.railHalfX + 0.17 * S, L.deckY + 0.16 * S, zB);
        sb.rotation.set(idx * 0.7, idx * 1.2, 0.3);
        chassisPivot.add(sb);
    }
    spareBoulderGeo.dispose();

    // Right Stanchion Hanging Siege Lantern
    const hookArm = makeTaperedTube([
        [-L.railHalfX - 0.04 * S, L.crossbarY - 0.16 * S, L.stanchionZ],
        [-L.railHalfX - 0.24 * S, L.crossbarY - 0.10 * S, L.stanchionZ + 0.04 * S],
        [-L.railHalfX - 0.30 * S, L.crossbarY - 0.20 * S, L.stanchionZ + 0.04 * S]
    ], [0.024 * S, 0.020 * S, 0.016 * S], 10, 8);
    chassisPivot.add(makeMesh('lantern_hook_arm', hookArm, matIron));
    hookArm.dispose();

    const lx = -L.railHalfX - 0.30 * S;
    const ly = L.crossbarY - 0.38 * S;
    const lz = L.stanchionZ + 0.04 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.07 * S], [0.02 * S, 0.11 * S], [0, 0.11 * S]], 10);
    const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lx, ly + 0.09 * S, lz);
    const lanternBase = makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.5)), matBrass);
    lanternBase.position.set(lx, ly - 0.10 * S, lz);
    const lanternGlass = makeMesh('lantern_glass', makeRoundedBox(0.14 * S, 0.17 * S, 0.14 * S, 0.016 * S, 1, 2.6), matGlass, false);
    lanternGlass.position.set(lx, ly, lz);
    const lanternFlame = makeMesh('lantern_flame_core', makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 1.45, seed: 7 }), matEmber, false);
    lanternFlame.position.set(lx, ly - 0.01 * S, lz);
    chassisPivot.add(lanternCap, lanternBase, lanternGlass, lanternFlame);
    lanternCapGeo.dispose();

    // 7. Optional Front Armored Mantlet Shield & Heraldic Decal (Structure Knob)
    let mantletHost = null;
    if (hasMantletShield) {
        const shieldW = L.railHalfX * 2 + 0.34 * S;
        const shieldH = 0.88 * S;
        const mantlet = markNamedPart(makeMesh('front_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(shieldW, shieldH, 0.09 * S, 0.018 * S, 2, 2.4)), matWood));
        mantlet.position.set(0, L.deckY + 0.44 * S, L.halfL - 0.10 * S);
        mantlet.rotation.x = -0.22;
        chassisPivot.add(mantlet);
        mantletHost = mantlet;

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.02 * S, 0.07 * S, 0.11 * S, 0.010 * S, 1, 2.5));
        for (const [idx, yS] of [-0.28 * S, 0.28 * S].entries()) {
            const strap = makeMesh(`mantlet_iron_strap_${idx}`, strapGeo, matIron);
            strap.position.set(0, yS, 0);
            mantlet.add(strap);
        }
        strapGeo.dispose();

        // Mount 512px Heraldic Siege Crest on Unobstructed Front Face
        mountSurfaceDecal('mantlet_heraldry_decal', mantlet, heraldryDecal, [0.46 * S, 0.46 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: mantlet
        });

        // Left Stanchion Siege Pennant Banner
        const pole = makeMesh('pennant_pole', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.72 * S], [0.036 * S, 0.76 * S], [0, 0.82 * S]], 8), matBrass);
        pole.position.set(L.railHalfX, L.crossbarY + 0.08 * S, L.stanchionZ);
        const flagGeo = makeBeveledExtrude([[0, 0], [0, -0.32 * S], [-0.46 * S, -0.22 * S], [-0.36 * S, -0.14 * S], [-0.52 * S, -0.04 * S]], 0.024 * S, 0.004 * S, { axis: 'x' });
        const flag = makeMesh('siege_pennant_flag', flagGeo, matCloth);
        flag.position.set(L.railHalfX, L.crossbarY + 0.76 * S, L.stanchionZ - 0.02 * S);
        chassisPivot.add(pole, flag);
        flagGeo.dispose();
    }

    // 8. Axles & 4 Rolling Spoked Wooden Wheels (aoAxis: 'radial_x')
    const ironTireGeo = makeLatheProfile([
        [L.rWheel - 0.035 * S, -L.wheelW * 0.52],
        [L.rWheel, -L.wheelW * 0.50],
        [L.rWheel, L.wheelW * 0.50],
        [L.rWheel - 0.035 * S, L.wheelW * 0.52],
        [L.rWheel - 0.045 * S, L.wheelW * 0.48],
        [L.rWheel - 0.045 * S, -L.wheelW * 0.48],
        [L.rWheel - 0.035 * S, -L.wheelW * 0.52]
    ], 22);
    ironTireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.115 * S, -L.wheelW * 0.45],
        [L.rWheel - 0.036 * S, -L.wheelW * 0.45],
        [L.rWheel - 0.036 * S, L.wheelW * 0.45],
        [L.rWheel - 0.115 * S, L.wheelW * 0.45],
        [L.rWheel - 0.115 * S, -L.wheelW * 0.45]
    ], 20);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.72],
        [L.rHub * 0.75, -L.wheelW * 0.72],
        [L.rHub, -L.wheelW * 0.52],
        [L.rHub, L.wheelW * 0.52],
        [L.rHub * 0.75, L.wheelW * 0.72],
        [0, L.wheelW * 0.72]
    ], 14);
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.44, L.rWheel * 1.66, 0.068 * S, 0.012 * S, 1, 2.4));
    const linchGeo = makeRoundedBox(0.032 * S, 0.12 * S, 0.032 * S, 0.006 * S, 1, 2.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_beam_${axleTag}`,
            [-L.trackHalfW, L.axleY, zPos],
            [L.trackHalfW, L.axleY, zPos],
            0.068 * S, matWoodDark, { embed: 0.04 * S, radialSeg: 10, parent: chassisPivot }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hanger = makeMesh(`axle_hanger_${axleTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.22 * S, 0.014 * S, 1, 2.5)), matIron);
            hanger.position.set(sgn * L.railHalfX, L.axleY + 0.04 * S, zPos);
            chassisPivot.add(hanger);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.axleY, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-18, 18] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.axleY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matWheelIron));
            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood));

            for (let k = 0; k < 4; k++) {
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                spoke.rotation.x = (k * Math.PI) / 4;
                wPivot.add(spoke);
            }
            const pin = makeMesh(`wheel_linchpin_${axleTag}${side}`, linchGeo, matWheelIron);
            pin.position.set(sgn * (L.wheelW * 0.68), 0, 0);
            wPivot.add(pin);
        }
    }
    ironTireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();
    linchGeo.dispose();
    rivetGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.05 * S, -L.halfL - 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', armOffset, [0, cupY, -0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('cargo_slot_1', chassisPivot, [L.railHalfX + 0.18 * S, L.deckY + 0.24 * S, -0.22 * S], [0, 0, 0], { accepts: ['projectile', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_catapult_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_catapult_arm', type: 'box', parentNode: armOffset,
        center: [0, L.armLen * 0.5, -0.04 * S], halfExtents: [0.24 * S, L.armLen * 0.52, 0.24 * S], layer: 'vehicle'
    });
    if (mantletHost) {
        addAutoCollider(mantletHost, { name: 'col_catapult_mantlet', type: 'box', parentNode: mantletHost, layer: 'vehicle' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}