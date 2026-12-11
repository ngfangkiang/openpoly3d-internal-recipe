// Asset: wheeled_ballista_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Siege Carriage

export const meta = {
    id: 'wheeled_ballista_cart',
    name: 'Wheeled Ballista Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'siege_fire'],
    sceneTags: ['siege', 'ballista', 'cart', 'medieval', 'military', 'wheeled_vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_oak', options: ['imperial_oak', 'ironclad_siege', 'royal_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        hasMantletShield: { type: 'boolean', group: 'structure', default: true },
        drawAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Siege Cart', values: { colorway: 'imperial_oak', accentColor: '', chassisLength: 3.2, hasMantletShield: true, drawAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Ballista', values: { colorway: 'royal_vanguard', accentColor: '', chassisLength: 2.8, hasMantletShield: false, drawAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Drawn Siege', values: { colorway: 'ironclad_siege', accentColor: '', chassisLength: 3.8, hasMantletShield: true, drawAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Fire-Bolt Raid', values: { colorway: 'ironclad_siege', accentColor: '#FF9E2C', chassisLength: 3.4, hasMantletShield: true, drawAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Deck Vanguard', values: { colorway: 'royal_vanguard', accentColor: '#D4A24C', chassisLength: 3.2, hasMantletShield: false, drawAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['siege_battering_ram', 'medieval_trebuchet', 'ironclad_ammo_wagon', 'fortress_mantlet_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeDiamondBlade, makeCogPoints, makeStrutBetween, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        buildElevatedTurret, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_oak', 'ironclad_siege', 'royal_vanguard'], 'imperial_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.8, 3.8, 3.2);
    const hasMantletShield = options.hasMantletShield !== undefined ? Boolean(options.hasMantletShield) : true;
    const drawAmount = clamp(options.drawAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasMantletShield, drawAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_oak: { wood: '#96643A', woodDark: '#633F20', iron: '#3A414A', brass: '#D4A24C', cloth: '#B8333D', rope: '#C9B28A', ember: '#FF9E2C' },
        ironclad_siege: { wood: '#6E5038', woodDark: '#473324', iron: '#2C323B', brass: '#B89352', cloth: '#3B4A5E', rope: '#B5A180', ember: '#FF6B2B' },
        royal_vanguard: { wood: '#A47144', woodDark: '#6B4626', iron: '#434B57', brass: '#E0B254', cloth: '#2F5DA8', rope: '#D4C19C', ember: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_oak;
    const emberHex = resolveHex(accentColor, pal.ember);
    const brassHex = resolveHex(accentColor, pal.brass);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        frameW: 1.16 * S,
        frameHalfW: 0.58 * S,
        rWheel: 0.48 * S,
        tireW: 0.19 * S,
        rHub: 0.13 * S,
        rAxle: 0.055 * S,
        trackHalfW: 0.86 * S,
        frontAxleZ: chassisLength * 0.29 * S,
        rearAxleZ: -chassisLength * 0.29 * S,
        deckY: 0.72 * S,
        deckThick: 0.08 * S,
        railH: 0.14 * S,
        railW: 0.12 * S,
        turretZ: 0.18 * S,
        drawSlide: drawAmount * 0.40 * S,
        rSkein: 0.115 * S,
        skeinH: 0.36 * S
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.75, metalness: 0.03, microKind: 'wood' });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.80, metalness: 0.03, microKind: 'wood' });
    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.75, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', aoAxis: 'radial_x' });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: brassHex, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_torsion_rope', 'cloth_accent', { color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matCloth = makeMat('mat_heraldic_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_siege_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: brassHex, accentColor: '#FFF6E5', transparentBg: false
        });
        ctx.strokeStyle = '#2C323B';
        ctx.lineWidth = 18;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px serif';
        ctx.textAlign = 'center';
        ctx.fillText('LEGIO IV', w * 0.5, h - 46, w - 96);
    }, { width: 512, height: 512, roughness: 0.65, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_oak;
        const ex = rHex(applied.accentColor, p.ember);
        const bx = rHex(applied.accentColor, p.brass);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(bx);
        if (matByName.mat_heraldic_cloth) matByName.mat_heraldic_cloth.color.set(p.cloth);
        if (matByName.mat_torsion_rope) matByName.mat_torsion_rope.color.set(p.rope);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(ex);
            setDayEmissive(matByName.mat_siege_ember, ex, 0.22);
            setNightEmissive(matByName.mat_siege_ember, ex, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Heavy Timber Chassis Frame & Deck Planks
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.length, 0.018 * S, 2, 2.4));
    const sideRails = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`chassis_rail_${tag}`, sideRailGeo, matWoodDark));
        rail.position.set(sgn * (L.frameHalfW - L.railW * 0.5), L.deckY - L.railH * 0.5 - 0.01 * S, 0);
        chassisPivot.add(rail);
        sideRails.push({ sgn, tag, rail });

        const trimBand = makeMesh(`chassis_iron_band_${tag}`, makeRoundedBox(0.028 * S, L.railH * 0.62, L.length * 0.86, 0.006 * S, 1, 2.5), matIron);
        trimBand.position.set(sgn * (L.frameHalfW + 0.008 * S), L.deckY - L.railH * 0.5 - 0.01 * S, 0);
        chassisPivot.add(trimBand);
    }
    sideRailGeo.dispose();

    const crossZ = [L.halfL - 0.14 * S, L.frontAxleZ, L.rearAxleZ, -L.halfL + 0.14 * S];
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.06 * S, L.railH * 0.92, 0.14 * S, 0.016 * S, 2, 2.4));
    for (let i = 0; i < crossZ.length; i++) {
        const beam = makeMesh(`chassis_crossbeam_${i}`, crossGeo, matWoodDark);
        beam.position.set(0, L.deckY - L.railH * 0.5 - 0.02 * S, crossZ[i]);
        chassisPivot.add(beam);
    }
    crossGeo.dispose();

    const plankCount = 5;
    const plankW = (L.frameW - 0.08 * S) / plankCount;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW - 0.012 * S, L.deckThick, L.length - 0.12 * S, 0.012 * S, 2, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const px = -L.frameHalfW + 0.04 * S + (i + 0.5) * plankW;
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckY + L.deckThick * 0.5 - 0.012 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    const sideCrestGeo = makeRoundedBox(0.03 * S, 0.24 * S, 0.56 * S, 0.008 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const crestPlate = makeMesh(`side_heraldry_plate_${tag}`, sideCrestGeo, matWood);
        crestPlate.position.set(sgn * (L.frameHalfW + 0.016 * S), L.deckY - 0.02 * S, 0);
        chassisPivot.add(crestPlate);
        mountSurfaceDecal(`side_heraldry_decal_${tag}`, crestPlate, decalCrest, [0.44 * S, 0.20 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });
    }
    sideCrestGeo.dispose();

    // Front Draft Tongue & Drawbar Yoke
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `draft_shaft_${tag}`,
            [sgn * 0.32 * S, L.deckY - 0.06 * S, L.halfL - 0.14 * S],
            [sgn * 0.16 * S, L.rWheel * 0.78, L.halfL + 0.68 * S],
            [0.042 * S, 0.034 * S], matWoodDark, { embed: 0.03 * S, parent: chassisPivot }
        );
    }
    const yoke = makeMesh('draft_yoke_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.07 * S, 0.09 * S, 0.014 * S, 2, 2.4)), matWood);
    yoke.position.set(0, L.rWheel * 0.78, L.halfL + 0.64 * S);
    const towRing = makeMesh('front_tow_ring', new THREE.TorusGeometry(0.065 * S, 0.016 * S, 6, 12), matIron);
    towRing.rotation.x = Math.PI * 0.5;
    towRing.position.set(0, L.rWheel * 0.78, L.halfL + 0.72 * S);
    chassisPivot.add(yoke, towRing);

    // Rear Recoil Stabilizer Spades & Rear Gunner Footboard + Tool Chest
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `recoil_spade_arm_${tag}`,
            [sgn * 0.42 * S, L.deckY - 0.04 * S, -L.halfL + 0.10 * S],
            [sgn * 0.50 * S, 0.10 * S, -L.halfL - 0.42 * S],
            [0.042 * S, 0.034 * S], matIron, { embed: 0.03 * S, parent: chassisPivot }
        );
        const spade = makeMesh(`recoil_spade_blade_${tag}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.04 * S, 0.008 * S, 2, 2.4), matIron);
        spade.position.set(sgn * 0.50 * S, 0.09 * S, -L.halfL - 0.44 * S);
        spade.rotation.x = -0.35;
        chassisPivot.add(spade);
    }

    const toolChest = makeMesh('rear_tool_chest', makeRecessedPanel(0.46 * S, 0.24 * S, 0.28 * S, 0.03 * S, 0.025 * S, 0.008 * S), matWoodDark);
    toolChest.position.set(-0.28 * S, L.deckY + L.deckThick + 0.11 * S, -L.halfL + 0.24 * S);
    const chestLatch = makeMesh('rear_tool_chest_latch', makeRoundedBox(0.08 * S, 0.06 * S, 0.03 * S, 0.006 * S, 1, 2.4), matBrass);
    chestLatch.position.set(-0.28 * S, L.deckY + L.deckThick + 0.14 * S, -L.halfL + 0.09 * S);
    chassisPivot.add(toolChest, chestLatch);

    const ropeCoil = makeMesh('rear_tow_rope_coil', new THREE.TorusGeometry(0.13 * S, 0.042 * S, 8, 16), matRope);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(0.32 * S, L.deckY + L.deckThick + 0.032 * S, -L.halfL + 0.26 * S);
    chassisPivot.add(ropeCoil);

    // 2. Front Mantlet Siege Shield (Structure Knob)
    if (hasMantletShield) {
        const shieldW = L.frameW + 0.18 * S;
        const shieldH = 0.50 * S;
        const shieldZ = L.halfL - 0.08 * S;
        const shieldBody = markNamedPart(makeMesh('mantlet_shield_wall', makeRecessedPanel(shieldW, shieldH, 0.09 * S, 0.06 * S, 0.028 * S, 0.012 * S), matWood));
        shieldBody.position.set(0, L.deckY + L.deckThick + shieldH * 0.5 - 0.02 * S, shieldZ);
        shieldBody.rotation.x = -0.14;
        chassisPivot.add(shieldBody);

        mountSurfaceDecal('mantlet_heraldry_decal', shieldBody, decalCrest, [0.44 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });

        for (const rowY of [0.12 * S, 0.38 * S]) {
            const band = makeMesh(`mantlet_iron_band_${rowY > 0.2 * S ? 'top' : 'bot'}`, makeRoundedBox(shieldW + 0.04 * S, 0.055 * S, 0.035 * S, 0.008 * S, 1, 2.4), matIron);
            band.position.set(0, L.deckY + L.deckThick + rowY, shieldZ + 0.048 * S - rowY * 0.14);
            band.rotation.x = -0.14;
            chassisPivot.add(band);
        }

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `mantlet_brace_${tag}`,
                [sgn * (L.frameHalfW - 0.06 * S), L.deckY + L.deckThick + 0.38 * S, shieldZ - 0.04 * S],
                [sgn * (L.frameHalfW - 0.06 * S), L.deckY + L.deckThick - 0.01 * S, shieldZ - 0.42 * S],
                0.032 * S, matIron, { embed: 0.025 * S, parent: chassisPivot }
            );
            const boss = makeMesh(`mantlet_boss_${tag}`, makeSmoothBlob(0.042 * S, { scaleZ: 0.55, wSeg: 8, hSeg: 6 }), matBrass);
            boss.position.set(sgn * (shieldW * 0.36), L.deckY + L.deckThick + 0.25 * S, shieldZ + 0.04 * S);
            chassisPivot.add(boss);
        }
    }

    // 3. Asymmetric Focal Accents: +X Bolt Quiver Rack & -X Hanging Brazier Lantern
    const rackZ = -0.28 * S;
    const rackBaseY = L.deckY + L.deckThick;
    const rackFrame = makeMesh('side_ammo_rack_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.72 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    rackFrame.position.set(L.frameHalfW - 0.06 * S, rackBaseY + 0.10 * S, rackZ);
    chassisPivot.add(rackFrame);

    const spareBoltShaftGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.92 * S], [0, 0.92 * S]], 8);
    spareBoltShaftGeo.rotateX(Math.PI * 0.5);
    const spareBoltHeadGeo = makeDiamondBlade(0.18 * S, 0.036 * S, 0.056 * S, 0.022 * S, 0.22);
    spareBoltHeadGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const bx = L.frameHalfW - 0.12 * S + (i % 2) * 0.09 * S;
        const by = rackBaseY + 0.19 * S + Math.floor(i / 2) * 0.075 * S;
        const bShaft = makeMesh(`spare_bolt_shaft_${i}`, spareBoltShaftGeo, matWood);
        bShaft.position.set(bx, by, rackZ - 0.44 * S);
        const bHead = makeMesh(`spare_bolt_head_${i}`, spareBoltHeadGeo, matIron);
        bHead.position.set(bx, by, rackZ + 0.46 * S);
        chassisPivot.add(bShaft, bHead);
    }
    spareBoltShaftGeo.dispose();
    spareBoltHeadGeo.dispose();

    const craneBase = [-L.frameHalfW + 0.06 * S, rackBaseY - 0.01 * S, -0.42 * S];
    const craneTop = [-L.frameHalfW - 0.14 * S, rackBaseY + 0.62 * S, -0.42 * S];
    makeStrutBetween('brazier_crane_post', craneBase, [craneBase[0], craneTop[1], craneBase[2]], 0.028 * S, matIron, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('brazier_crane_arm', [craneBase[0], craneTop[1], craneBase[2]], craneTop, 0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('brazier_chain', craneTop, [craneTop[0], craneTop[1] - 0.16 * S, craneTop[2]], 0.012 * S, matIron, { embed: 0.015 * S, parent: chassisPivot });

    const brazierBowlGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.02 * S], [0.105 * S, 0.11 * S], [0.088 * S, 0.12 * S], [0, 0.06 * S]], 10);
    const brazierBowl = makeMesh('brazier_iron_bowl', brazierBowlGeo, matIron);
    brazierBowl.position.set(craneTop[0], craneTop[1] - 0.28 * S, craneTop[2]);
    const brazierEmber = makeMesh('brazier_ember_core', makeSmoothBlob(0.068 * S, { scaleY: 0.85, wSeg: 10, hSeg: 8 }), matEmber, false);
    brazierEmber.position.set(craneTop[0], craneTop[1] - 0.18 * S, craneTop[2]);
    chassisPivot.add(brazierBowl, brazierEmber);
    brazierBowlGeo.dispose();

    // 4. Axles, Bolsters & Spoked Iron-Rimmed Siege Wheels (aoAxis: 'radial_x')
    const wheelRimGeo = makeLatheProfile([
        [L.rWheel - 0.032 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.46],
        [L.rWheel, L.tireW * 0.46],
        [L.rWheel - 0.032 * S, L.tireW * 0.5],
        [L.rWheel - 0.032 * S, -L.tireW * 0.5]
    ], 20);
    wheelRimGeo.rotateZ(Math.PI * 0.5);

    const wheelFelloeGeo = makeLatheProfile([
        [L.rWheel - 0.095 * S, -L.tireW * 0.44],
        [L.rWheel - 0.028 * S, -L.tireW * 0.44],
        [L.rWheel - 0.028 * S, L.tireW * 0.44],
        [L.rWheel - 0.095 * S, L.tireW * 0.44],
        [L.rWheel - 0.095 * S, -L.tireW * 0.44]
    ], 20);
    wheelFelloeGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -L.tireW * 0.68],
        [L.rHub * 0.82, -L.tireW * 0.68],
        [L.rHub, -L.tireW * 0.30],
        [L.rHub, L.tireW * 0.30],
        [L.rHub * 0.82, L.tireW * 0.68],
        [0, L.tireW * 0.68]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rHub * 0.62, -0.02 * S],
        [L.rHub * 0.48, 0.055 * S],
        [0, 0.065 * S]
    ], 10);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], L.rAxle, matIron, { embed: 0.03 * S, parent: chassisPivot });
        const bolster = makeMesh(`axle_bolster_${axleTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.16 * S, 0.16 * S, 0.16 * S, 0.018 * S, 2, 2.4)), matWoodDark);
        bolster.position.set(0, L.rWheel + 0.11 * S, zPos);
        chassisPivot.add(bolster);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const steerHost = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-26, 26] }
                }))
                : chassisPivot;

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, steerHost, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const rimMesh = makeMesh(`wheel_rim_${axleTag}${side}`, wheelRimGeo, matWheelIron);
            const felloeMesh = makeMesh(`wheel_felloe_${axleTag}${side}`, wheelFelloeGeo, matWheelWood);
            const hubMesh = makeMesh(`wheel_hub_${axleTag}${side}`, wheelHubGeo, matWheelWood);
            const capMesh = makeMesh(`wheel_cap_${axleTag}${side}`, hubCapGeo, matWheelIron);
            capMesh.position.set(sgn * (L.tireW * 0.66), 0, 0);
            if (sgn < 0) capMesh.rotation.y = Math.PI;
            wPivot.add(rimMesh, felloeMesh, hubMesh, capMesh);

            const spokeCount = 6;
            for (let k = 0; k < spokeCount; k++) {
                const ang = (k / spokeCount) * Math.PI * 2;
                const yOuter = Math.sin(ang) * (L.rWheel - 0.075 * S);
                const zOuter = Math.cos(ang) * (L.rWheel - 0.075 * S);
                makeStrutBetween(
                    `wheel_spoke_${axleTag}${side}_${k}`,
                    [0, Math.sin(ang) * (L.rHub * 0.65), Math.cos(ang) * (L.rHub * 0.65)],
                    [0, yOuter, zOuter],
                    [0.034 * S, 0.026 * S], matWheelWood, { embed: 0.025 * S, radialSeg: 8, parent: wPivot }
                );
            }
        }
    }
    wheelRimGeo.dispose();
    wheelFelloeGeo.dispose();
    wheelHubGeo.dispose();
    hubCapGeo.dispose();

    // 5. Elevated Ballista Turret, Torsion Skein Bow Arms, Windlass & Recoil Carriage
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.deckY + L.deckThick - 0.01 * S,
        turretY: L.deckY + L.deckThick + 0.34 * S,
        turretZ: L.turretZ,
        frontDeckY: L.deckY + L.deckThick + (hasMantletShield ? 0.50 * S : 0.05 * S),
        trunnionHeight: 0.28 * S,
        cradleHalfW: 0.16 * S,
        barrelOffsetZ: 0.06 * S,
        recoilStroke: 0.44 * S
    }, { frame: matWoodDark, trim: matIron, armor: matBrass });

    const bPitch = turret.barrelPitch;
    const stockW = Math.min(0.24 * S, turret.cradleInnerHalfW * 1.78);
    const stockLen = 1.88 * S;
    const stock = markNamedPart(makeMesh('ballista_main_stock', bakeConvexEdgeHighlight(makeRoundedBox(stockW, 0.15 * S, stockLen, 0.018 * S, 2, 2.4)), matWood));
    stock.position.set(0, 0.02 * S, 0.06 * S);
    const flightGroove = makeMesh('ballista_flight_rail', makeRecessedPanel(stockW * 0.78, 0.055 * S, stockLen * 0.92, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matWoodDark);
    flightGroove.position.set(0, 0.105 * S, 0.08 * S);
    bPitch.add(stock, flightGroove);

    // Front Torsion Frame & Twin Rope Skein Drums
    const torsionZ = 0.78 * S;
    const torsionSpanW = 0.94 * S;
    const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(torsionSpanW, 0.085 * S, 0.24 * S, 0.016 * S, 2, 2.4));
    const tBarTop = makeMesh('torsion_frame_top', tBarGeo, matWoodDark);
    tBarTop.position.set(0, 0.24 * S, torsionZ);
    const tBarBot = makeMesh('torsion_frame_bot', tBarGeo, matWoodDark);
    tBarBot.position.set(0, -0.18 * S, torsionZ);
    bPitch.add(tBarTop, tBarBot);
    tBarGeo.dispose();

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.44 * S, 0.18 * S, 0.014 * S, 2, 2.4));
    for (const sx of [-0.42 * S, -0.16 * S, 0.16 * S, 0.42 * S]) {
        const post = makeMesh(`torsion_stanchion_${sx > 0 ? 'l' : 'r'}_${Math.abs(sx) > 0.25 * S ? 'out' : 'in'}`, stanchionGeo, matWoodDark);
        post.position.set(sx, 0.03 * S, torsionZ);
        bPitch.add(post);
    }
    stanchionGeo.dispose();

    const skeinGeo = makeLatheProfile([
        [0, -L.skeinH * 0.5],
        [L.rSkein * 0.88, -L.skeinH * 0.48],
        [L.rSkein, -L.skeinH * 0.22],
        [L.rSkein * 0.94, 0],
        [L.rSkein, L.skeinH * 0.22],
        [L.rSkein * 0.88, L.skeinH * 0.48],
        [0, L.skeinH * 0.5]
    ], 14);
    const capstanGeo = makeLatheProfile([[0, 0], [L.rSkein * 0.96, 0], [L.rSkein * 0.86, 0.05 * S], [0, 0.05 * S]], 12);

    const bowTipPositions = [];
    const flexBack = drawAmount * 0.14 * S;
    const flexIn = drawAmount * 0.06 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * 0.29 * S;
        const skein = markNamedPart(makeMesh(`torsion_skein_${tag}`, skeinGeo, matRope));
        skein.position.set(sx, 0.03 * S, torsionZ);
        const capTop = makeMesh(`capstan_top_${tag}`, capstanGeo, matBrass);
        capTop.position.set(sx, 0.27 * S, torsionZ);
        const capBot = makeMesh(`capstan_bot_${tag}`, capstanGeo, matBrass);
        capBot.position.set(sx, -0.22 * S, torsionZ);
        capBot.rotation.x = Math.PI;
        bPitch.add(skein, capTop, capBot);

        const tipPos = [sgn * (1.06 * S - flexIn), 0.12 * S, torsionZ - 0.34 * S - flexBack];
        bowTipPositions.push(tipPos);
        const armPts = [
            [sx, 0.08 * S, torsionZ],
            [sgn * 0.56 * S, 0.10 * S, torsionZ - 0.06 * S - flexBack * 0.3],
            [sgn * 0.84 * S, 0.11 * S, torsionZ - 0.18 * S - flexBack * 0.65],
            tipPos
        ];
        const armGeo = makeTaperedTube(armPts, [0.062 * S, 0.052 * S, 0.040 * S, 0.026 * S], 12, 8, { profile: 'rect', aspect: 1.35 });
        const armMesh = markNamedPart(makeMesh(`bow_arm_${tag}`, armGeo, matWood));
        const tipCap = makeMesh(`bow_tip_cap_${tag}`, makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6 }), matBrass);
        tipCap.position.set(tipPos[0], tipPos[1], tipPos[2]);
        bPitch.add(armMesh, tipCap);
        armGeo.dispose();
    }
    skeinGeo.dispose();
    capstanGeo.dispose();

    // Rear Windlass Drum, Ratchet Gear & Crank Handles
    const windlassPivot = markNamedPart(mountPivotAtLocal('windlass_pivot', bPitch, [0, 0.02 * S, -0.82 * S], {
        role: 'windlass_crank', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([[0, -0.18 * S], [0.068 * S, -0.18 * S], [0.068 * S, 0.18 * S], [0, 0.18 * S]], 12);
    drumGeo.rotateZ(Math.PI * 0.5);
    const drumMesh = makeMesh('windlass_drum', drumGeo, matRope);
    const cogGeo = makeBeveledExtrude(makeCogPoints(12, 0.12 * S, 0.088 * S, 0.45), 0.032 * S, 0.006 * S, { axis: 'x' });
    const cogMesh = makeMesh('windlass_ratchet_gear', cogGeo, matIron);
    cogMesh.position.set(0.16 * S, 0, 0);
    windlassPivot.add(drumMesh, cogMesh);
    drumGeo.dispose();
    cogGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`windlass_crank_arm_${tag}`, [sgn * 0.18 * S, 0, 0], [sgn * 0.24 * S, sgn * 0.18 * S, 0], 0.018 * S, matIron, { embed: 0.015 * S, parent: windlassPivot });
        makeStrutBetween(`windlass_handle_${tag}`, [sgn * 0.23 * S, sgn * 0.18 * S, 0], [sgn * 0.36 * S, sgn * 0.18 * S, 0], 0.022 * S, matWood, { embed: 0.012 * S, parent: windlassPivot });
    }

    // Sliding Bolt Carriage & Loaded Siege Bolt on recoil_pivot
    const sliderOffset = makeOffsetGroup(turret.recoilPivot, 'slider_offset', { pos: [0, 0, -L.drawSlide] });
    const nockBaseZ = 0.16 * S;
    const carriage = markNamedPart(makeMesh('bolt_slider_carriage', bakeConvexEdgeHighlight(makeRoundedBox(stockW * 1.18, 0.11 * S, 0.26 * S, 0.016 * S, 2, 2.4)), matIron));
    carriage.position.set(0, 0.12 * S, nockBaseZ);
    const triggerClaw = makeMesh('trigger_brass_claw', makeRoundedBox(0.08 * S, 0.075 * S, 0.10 * S, 0.010 * S, 1, 2.4), matBrass);
    triggerClaw.position.set(0, 0.18 * S, nockBaseZ - 0.02 * S);
    sliderOffset.add(carriage, triggerClaw);

    const boltShaftGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 1.24 * S], [0, 1.24 * S]], 10);
    boltShaftGeo.rotateX(Math.PI * 0.5);
    const boltShaft = markNamedPart(makeMesh('siege_bolt_shaft', boltShaftGeo, matWood));
    boltShaft.position.set(0, 0.145 * S, nockBaseZ - 0.06 * S);
    const boltHeadGeo = makeDiamondBlade(0.28 * S, 0.052 * S, 0.082 * S, 0.032 * S, 0.25);
    boltHeadGeo.rotateX(Math.PI * 0.5);
    const boltHead = markNamedPart(makeMesh('siege_bolt_head', boltHeadGeo, matIron));
    boltHead.position.set(0, 0.145 * S, nockBaseZ + 1.16 * S);
    const boltEmber = makeMesh('siege_bolt_fire_wrap', makeSmoothBlob(0.048 * S, { scaleZ: 1.75, wSeg: 10, hSeg: 8 }), matEmber, false);
    boltEmber.position.set(0, 0.145 * S, nockBaseZ + 1.10 * S);
    sliderOffset.add(boltShaft, boltHead, boltEmber);
    boltShaftGeo.dispose();
    boltHeadGeo.dispose();

    const fletchGeo = makeRoundedBox(0.095 * S, 0.014 * S, 0.22 * S, 0.004 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const fletch = makeMesh(`siege_bolt_fletch_${sgn > 0 ? 'l' : 'r'}`, fletchGeo, matCloth);
        fletch.position.set(sgn * 0.058 * S, 0.145 * S, nockBaseZ + 0.06 * S);
        sliderOffset.add(fletch);
    }
    fletchGeo.dispose();

    // Taut Bowstring from Bow Tips to Drawn Nock
    const drawnNock = [0, 0.145 * S, nockBaseZ + 0.04 * S - L.drawSlide];
    makeStrutBetween('bowstring_l', bowTipPositions[1], drawnNock, 0.012 * S, matRope, { embed: 0.012 * S, radialSeg: 6, parent: bPitch });
    makeStrutBetween('bowstring_r', bowTipPositions[0], drawnNock, 0.012 * S, matRope, { embed: 0.012 * S, radialSeg: 6, parent: bPitch });

    // 6. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + L.deckThick + 0.02 * S, -L.halfL + 0.56 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', sliderOffset, [0, 0.145 * S, nockBaseZ + 1.44 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('quiver_slot', chassisPivot, [L.frameHalfW - 0.06 * S, rackBaseY + 0.24 * S, rackZ], [0, 0, 0], { accepts: ['ammo_quiver'] });

    addAutoCollider(chassisPivot, { name: 'col_ballista_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_ballista_bow', type: 'box', parentNode: bPitch,
        center: [0, 0.08 * S, 0.42 * S], halfExtents: [1.08 * S, 0.26 * S, 0.56 * S], layer: 'vehicle'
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