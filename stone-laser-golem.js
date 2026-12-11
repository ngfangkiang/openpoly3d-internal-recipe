// Asset: stone_laser_golem | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16B_combat_walker_mech) | Rig: biped_humanoid
// Monolithic runic stone golem with recessed chest laser core, hinged blast shutter, and optional shoulder laser cannon.

export const meta = {
    id: 'stone_laser_golem',
    name: 'Stone Laser Golem',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'biped_golem', 'laser_emitter', 'articulated_core_hatch'],
    sceneTags: ['golem', 'stone', 'laser', 'mech', 'titan', 'ancient', 'boss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_cyan', options: ['granite_cyan', 'basalt_amber', 'obsidian_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasLaserCannon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Granite Sentinel',
            values: { colorway: 'granite_cyan', accentColor: '', armorBulk: 1.0, hasLaserCannon: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Monolith',
            values: { colorway: 'granite_cyan', accentColor: '', armorBulk: 0.85, hasLaserCannon: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Colossus',
            values: { colorway: 'basalt_amber', accentColor: '', armorBulk: 1.2, hasLaserCannon: true, openAmount: 0.85, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Overcharged Core',
            values: { colorway: 'obsidian_magenta', accentColor: '#00E5FF', armorBulk: 1.05, hasLaserCannon: true, openAmount: 1.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Brawler Bastion',
            values: { colorway: 'basalt_amber', accentColor: '#FF9E2C', armorBulk: 1.15, hasLaserCannon: false, openAmount: 0.5, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['runic_laser_turret', 'crystal_energy_pylon', 'obsidian_golem_shield', 'ancient_mech_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, registerJoint,
        buildHumanoidRigTrunk, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_cyan', 'basalt_amber', 'obsidian_magenta'], 'granite_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasLaserCannon = options.hasLaserCannon !== undefined ? Boolean(options.hasLaserCannon) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasLaserCannon, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_cyan: { stone: '#7A828E', stoneDark: '#525964', frame: '#3A414A', brass: '#D4A24C', glow: '#00E5FF' },
        basalt_amber: { stone: '#5B5E66', stoneDark: '#3B3E46', frame: '#2E333B', brass: '#C8923E', glow: '#FF9E2C' },
        obsidian_magenta: { stone: '#444652', stoneDark: '#2B2C36', frame: '#23262F', brass: '#B8C4D0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.16 * S;
    const upperLegLen = 0.44 * S;
    const lowerLegLen = 0.42 * S;
    const hipY = soleH + upperLegLen + lowerLegLen;
    const torsoH = 0.72 * S;

    const L = strictLayout({
        S,
        armorBulk,
        soleH,
        upperLegLen,
        lowerLegLen,
        legLength: upperLegLen + lowerLegLen,
        hipY,
        hipHalfW: 0.24 * S * armorBulk,
        torsoLocalY: 0.14 * S,
        chestLocalY: 0.34 * S,
        torsoH,
        torsoW: 0.78 * S * armorBulk,
        torsoD: 0.56 * S * armorBulk,
        neckLocalY: torsoH + 0.02 * S,
        headH: 0.56 * S,
        headW: 0.44 * S,
        headD: 0.44 * S,
        shoulderHalfW: 0.54 * S * armorBulk,
        shoulderLocalY: torsoH * 0.78,
        upperArmLen: 0.42 * S,
        lowerArmLen: 0.40 * S,
        rCore: 0.13 * S,
        rAnkle: 0.095 * S,
        rKnee: 0.115 * S,
        rArmTop: 0.11 * S * armorBulk,
        rArmJoint: 0.095 * S * armorBulk,
        rArmEnd: 0.088 * S * armorBulk,
        rLegTop: 0.135 * S * armorBulk,
        rLegJoint: 0.112 * S * armorBulk,
        rLegEnd: 0.10 * S * armorBulk
    });

    const matStone = makeMat('mat_golem_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matStoneDark = makeMat('mat_golem_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.86,
        metalness: 0.05,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matFrame = makeMat('mat_golem_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_golem_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matLaser = makeMat('mat_golem_laser', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const runeSealMat = makeCanvasDecal('mat_golem_rune_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOut * 0.62;
            const py = cy + Math.sin(a) * rOut * 0.62;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLG-01', cx, cy, w * 0.52);
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.35,
        metalness: 0.25,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const backGlyphMat = makeCanvasDecal('mat_golem_back_glyph', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 64);
        ctx.lineTo(w * 0.76, h * 0.38);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.lineTo(w * 0.24, h * 0.38);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV RUNE', w * 0.5, h * 0.84, w * 0.78);
    }, {
        width: 512,
        height: 512,
        roughness: 0.4,
        metalness: 0.2,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.05 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_stone_dark) matByName.mat_golem_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_golem_frame) matByName.mat_golem_frame.color.set(p.frame);
        if (matByName.mat_golem_brass) matByName.mat_golem_brass.color.set(p.brass);
        if (matByName.mat_golem_laser) {
            matByName.mat_golem_laser.color.set(g);
            setDayEmissive(matByName.mat_golem_laser, g, 0.45);
            setNightEmissive(matByName.mat_golem_laser, g, 1.65);
        }
        if (matByName.mat_golem_rune_seal) {
            setDayEmissive(matByName.mat_golem_rune_seal, g, 0.28);
            setNightEmissive(matByName.mat_golem_rune_seal, g, 1.15);
        }
        if (matByName.mat_golem_back_glyph) {
            setDayEmissive(matByName.mat_golem_back_glyph, g, 0.22);
            setNightEmissive(matByName.mat_golem_back_glyph, g, 1.05);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, {
        rigTier: options.rigTier ?? 'lite_11',
        useBones: true
    });

    // ---- Pelvis & Lower Waist Armor ----
    const pelvisBlock = markNamedPart(makeMesh(
        'pelvis_monolith',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, 0.24 * S, L.torsoD * 0.74, 0.035 * S, 2, 2.55)),
        matStoneDark
    ));
    pelvisBlock.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisBlock);

    const loinSlab = makeMesh(
        'pelvis_front_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.26 * S, 0.10 * S, 0.025 * S, 2, 2.4)),
        matStone
    );
    loinSlab.position.set(0, -0.02 * S, L.torsoD * 0.38);
    loinSlab.rotation.x = -0.06;
    trunk.hipsPivot.add(loinSlab);

    const rearBeltBlock = makeMesh(
        'pelvis_rear_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.20 * S, 0.11 * S, 0.025 * S, 2, 2.45)),
        matStone
    );
    rearBeltBlock.position.set(0, 0.02 * S, -L.torsoD * 0.37);
    trunk.hipsPivot.add(rearBeltBlock);

    for (const sgn of [-1, 1]) {
        const hipDrumGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.12 * S, 0], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 12);
        hipDrumGeo.rotateZ(Math.PI * 0.5);
        const hipDrum = makeMesh(`hip_drum_${sgn > 0 ? 'l' : 'r'}`, hipDrumGeo, matFrame);
        hipDrum.position.set(sgn * L.hipHalfW * 0.96, 0, 0);
        trunk.hipsPivot.add(hipDrum);
        hipDrumGeo.dispose();
    }

    // ---- Lower Torso Core (spine waist bridge) ----
    const waistCore = makeMesh(
        'waist_inner_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.56, 0.28 * S, L.torsoD * 0.58, 0.03 * S, 2, 2.5)),
        matFrame
    );
    waistCore.position.set(0, 0.14 * S, 0);
    trunk.lowerTorsoHost.add(waistCore);

    // ---- Upper Torso Monolith, Recessed Laser Bay & Hinged Shutter ----
    const upperMidY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const chestMonolith = markNamedPart(makeMesh(
        'chest_monolith_block',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.76, L.torsoD, 0.05 * S, { segments: 2, smoothness: 2.5, taper: 1.14, taperAnchor: 'bottom' })),
        matStone
    ));
    chestMonolith.position.set(0, upperMidY, 0);
    trunk.upperTorsoHost.add(chestMonolith);

    const collarStone = makeMesh(
        'torso_collar_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, 0.12 * S, L.torsoD * 0.72, 0.025 * S, 2, 2.45)),
        matStoneDark
    );
    collarStone.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.01 * S), -0.02 * S);
    trunk.upperTorsoHost.add(collarStone);

    const neckGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.115 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const neckCol = makeMesh('neck_column', neckGeo, matFrame);
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0);
    trunk.upperTorsoHost.add(neckCol);
    neckGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ribPlate = makeMesh(
            `chest_rib_plate_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.torsoH * 0.44, L.torsoD * 0.64, 0.022 * S, 2, 2.4)),
            matStoneDark
        );
        ribPlate.position.set(sgn * (L.torsoW * 0.50), upperMidY - 0.02 * S, 0.02 * S);
        ribPlate.rotation.z = sgn * (0.04 + (rand() - 0.5) * 0.03);
        trunk.upperTorsoHost.add(ribPlate);
    }

    const chestBayY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const chestBayZ = L.torsoD * 0.50 - 0.01 * S;
    const chestRecess = markNamedPart(makeMesh(
        'chest_laser_bay',
        makeRecessedPanel(0.40 * S * armorBulk, 0.36 * S, 0.12 * S, 0.045 * S, 0.075 * S, 0.012 * S),
        matFrame
    ));
    chestRecess.position.set(0, chestBayY, chestBayZ);
    trunk.upperTorsoHost.add(chestRecess);

    const irisGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.24, 0], [L.rCore * 1.28, 0.035 * S],
        [L.rCore * 0.92, 0.048 * S], [L.rCore * 0.85, 0.015 * S], [0, 0.015 * S]
    ], 16);
    irisGeo.rotateX(Math.PI * 0.5);
    const irisRing = makeMesh('chest_laser_iris_ring', irisGeo, matBrass);
    irisRing.position.set(0, chestBayY, chestBayZ + 0.015 * S);
    trunk.upperTorsoHost.add(irisRing);
    irisGeo.dispose();

    const corePivot = markNamedPart(makeBonePivot('core_pivot', trunk.upperTorsoHost, [0, chestBayY, chestBayZ + 0.04 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z' }
    }));
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.78, 0)), 0.14);
    const prismMesh = makeMesh('laser_core_prism', prismGeo, matLaser, false);
    prismMesh.scale.set(1, 1, 0.65);
    corePivot.add(prismMesh);

    const emitterLensGeo = makeLatheProfile([[0, 0], [L.rCore * 0.56, 0], [L.rCore * 0.42, 0.045 * S], [0, 0.055 * S]], 12);
    emitterLensGeo.rotateX(Math.PI * 0.5);
    const emitterLens = makeMesh('laser_core_lens', emitterLensGeo, matLaser, false);
    emitterLens.position.set(0, 0, 0.03 * S);
    corePivot.add(emitterLens);
    emitterLensGeo.dispose();

    const chestHatchPivot = markNamedPart(makeBonePivot('chest_hatch_pivot', trunk.upperTorsoHost, [0, chestBayY + 0.18 * S, chestBayZ + 0.065 * S], {
        role: 'hatch_hinge',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-70, 0] },
        defaultOpenRatio: openAmount
    }));
    const chestHatchOffset = makeOffsetGroup(chestHatchPivot, 'chest_hatch_offset', { rot: [-openAmount * 1.05, 0, 0] });
    const shutterSlab = makeMesh(
        'chest_blast_shutter',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.30 * S, 0.055 * S, 0.015 * S, 2, 2.4)),
        matStoneDark
    );
    shutterSlab.position.set(0, -0.15 * S, 0.025 * S);
    chestHatchOffset.add(shutterSlab);

    for (const sgn of [-1, 1]) {
        const bolt = makeMesh(`shutter_rivet_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.045 * S, 0.03 * S, 0.01 * S, 1, 2.3), matBrass);
        bolt.position.set(sgn * 0.10 * S * armorBulk, -0.24 * S, 0.055 * S);
        chestHatchOffset.add(bolt);
    }

    // ---- Dorsal Monolith Pack & Twin Rune Thruster Pylons (Back-3/4 Polish) ----
    const backPack = markNamedPart(makeMesh(
        'dorsal_monolith_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.68, L.torsoH * 0.66, 0.24 * S, 0.035 * S, 2, 2.45)),
        matStoneDark
    ));
    backPack.position.set(0, upperMidY + 0.04 * S, -L.torsoD * 0.50 - 0.06 * S);
    trunk.upperTorsoHost.add(backPack);

    const backVent = makeMesh(
        'dorsal_exhaust_vent',
        makeRecessedPanel(L.torsoW * 0.42, 0.16 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S),
        matFrame
    );
    backVent.rotation.y = Math.PI;
    backVent.position.set(0, upperMidY - 0.14 * S, -L.torsoD * 0.50 - 0.18 * S);
    trunk.upperTorsoHost.add(backVent);

    mountSurfaceDecal('decal_back_rune_glyph', backPack, backGlyphMat, [0.28 * S, 0.28 * S], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0.07 * S],
        conformToSurface: 'auto',
        parent: trunk.upperTorsoHost
    });

    const thrusterPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(makeBonePivot(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * L.torsoW * 0.34,
            upperMidY + 0.16 * S,
            -L.torsoD * 0.50 - 0.14 * S
        ], {
            role: 'thruster_gimbal',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-15, 25] }
        }));
        thrusterPivots[side] = tPivot;
        const tOffset = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [-0.22, 0, sgn * 0.14] });
        const pylonStone = makeMesh(
            `rune_pylon_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.42 * S, 0.16 * S, 0.025 * S, { segments: 2, smoothness: 2.35, taper: 0.74, taperAnchor: 'bottom' })),
            matStone
        );
        pylonStone.position.set(0, 0.10 * S, -0.04 * S);
        tOffset.add(pylonStone);

        const pylonCollar = makeMesh(`rune_pylon_collar_${side}`, makeRoundedBox(0.19 * S, 0.06 * S, 0.19 * S, 0.015 * S, 1, 2.4), matBrass);
        pylonCollar.position.set(0, -0.06 * S, -0.04 * S);
        tOffset.add(pylonCollar);

        const nozzleGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 10);
        nozzleGeo.rotateX(Math.PI);
        const nozzle = makeMesh(`rune_pylon_core_${side}`, nozzleGeo, matLaser, false);
        nozzle.position.set(0, -0.10 * S, -0.04 * S);
        tOffset.add(nozzle);
        nozzleGeo.dispose();
    }

    // ---- Monolithic Cyclopean Laser Head (23% Total Height) ----
    const headBaseY = L.headH * 0.46;
    const headBlock = markNamedPart(makeMesh(
        'golem_head_monolith',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH * 0.86, L.headD, 0.045 * S, { segments: 2, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom' })),
        matStone
    ));
    headBlock.position.set(0, headBaseY, 0);
    trunk.headPivot.add(headBlock);

    const browRidge = makeMesh(
        'golem_head_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.06, 0.11 * S, L.headD * 0.42, 0.022 * S, 2, 2.3)),
        matStoneDark
    );
    browRidge.position.set(0, headBaseY + 0.15 * S, L.headD * 0.34);
    trunk.headPivot.add(browRidge);

    const visorHousing = makeMesh(
        'golem_visor_housing',
        makeRecessedPanel(L.headW * 0.78, 0.14 * S, 0.09 * S, 0.025 * S, 0.05 * S, 0.008 * S),
        matFrame
    );
    visorHousing.position.set(0, headBaseY + 0.03 * S, L.headD * 0.49);
    trunk.headPivot.add(visorHousing);

    const cyclopsLens = makeMesh(
        'golem_cyclops_laser_lens',
        makeRoundedBox(L.headW * 0.56, 0.075 * S, 0.05 * S, 0.015 * S, 2, 2.5),
        matLaser,
        false
    );
    cyclopsLens.position.set(0, headBaseY + 0.03 * S, L.headD * 0.50);
    trunk.headPivot.add(cyclopsLens);

    const jawBlock = makeMesh(
        'golem_head_jaw',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, 0.12 * S, L.headD * 0.32, 0.02 * S, 2, 2.35)),
        matStoneDark
    );
    jawBlock.position.set(0, headBaseY - 0.14 * S, L.headD * 0.38);
    trunk.headPivot.add(jawBlock);

    // Crown rune spires + asymmetric left sensor fin
    for (const sgn of [-1, 1]) {
        const spike = makeMesh(
            `head_crown_crest_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.14 * S, 0.24 * S, 0.018 * S, 1, 2.3)),
            matBrass
        );
        spike.position.set(sgn * 0.11 * S, headBaseY + L.headH * 0.44, -0.02 * S);
        spike.rotation.z = sgn * -0.16;
        trunk.headPivot.add(spike);
    }

    const asymFinPts = [[0, 0], [0.14 * S, 0.03 * S], [0.18 * S, 0.22 * S], [0.04 * S, 0.18 * S]];
    const asymFin = makeMesh(
        'head_asym_rune_fin_l',
        bakeConvexEdgeHighlight(makeBeveledExtrude(asymFinPts, 0.04 * S, 0.008 * S, { axis: 'x' })),
        matBrass
    );
    asymFin.position.set(L.headW * 0.52, headBaseY + 0.02 * S, -0.04 * S);
    trunk.headPivot.add(asymFin);

    // ---- Articulated Pauldrons (Strictly Clear of Head) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPivot = markNamedPart(makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.shoulderHalfW * 0.88),
            trunk.toUpperTorsoY(L.torsoH * 0.88),
            0
        ], {
            role: 'pauldron_hinge',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-8, 36] : [-36, 8] }
        }));
        const pSlab = makeMesh(
            `pauldron_stone_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * armorBulk, 0.26 * S, 0.36 * S * armorBulk, 0.035 * S, 2, 2.4)),
            matStone
        );
        pSlab.position.set(sgn * 0.12 * S * armorBulk, 0.02 * S, 0);
        pSlab.rotation.z = sgn * -0.18;
        pPivot.add(pSlab);

        const pTrim = makeMesh(
            `pauldron_brass_trim_${side}`,
            makeRoundedBox(0.22 * S * armorBulk, 0.055 * S, 0.38 * S * armorBulk, 0.015 * S, 1, 2.4),
            matBrass
        );
        pTrim.position.set(sgn * 0.13 * S * armorBulk, -0.09 * S, 0);
        pTrim.rotation.z = sgn * -0.18;
        pPivot.add(pTrim);
    }

    // ---- Optional Asymmetric Right-Shoulder Stone Laser Cannon (Structure Knob) ----
    let cannonMuzzleHost = null;
    if (hasLaserCannon) {
        const cMountX = -L.shoulderHalfW * 0.68;
        const cMountY = trunk.toUpperTorsoY(L.torsoH + 0.14 * S);
        const cannonGrp = markNamedPart(makeGroup('shoulder_laser_cannon_grp'));
        cannonGrp.position.set(cMountX, cMountY, -0.04 * S);
        trunk.upperTorsoHost.add(cannonGrp);

        makeStrutBetween('cannon_mount_pylon', [0, -0.14 * S, 0], [0, 0.04 * S, 0], [0.065 * S, 0.055 * S], matFrame, { parent: cannonGrp });

        const receiver = makeMesh(
            'laser_cannon_receiver',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.44 * S, 0.028 * S, 2, 2.45)),
            matStoneDark
        );
        receiver.position.set(0, 0.08 * S, 0.08 * S);
        cannonGrp.add(receiver);

        const shroud = makeMesh(
            'laser_cannon_shroud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.15 * S, 0.36 * S, 0.022 * S, 2, 2.4)),
            matStone
        );
        shroud.position.set(0, 0.09 * S, 0.38 * S);
        cannonGrp.add(shroud);

        const barrelGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.038 * S, 0.56 * S], [0, 0.56 * S]], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = makeMesh('laser_cannon_barrel', barrelGeo, matFrame);
        barrelMesh.position.set(0, 0.08 * S, 0.22 * S);
        cannonGrp.add(barrelMesh);
        barrelGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const coilGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S], [0, 0.028 * S]], 12);
            coilGeo.rotateX(Math.PI * 0.5);
            const coil = makeMesh(`laser_cannon_coil_${i}`, coilGeo, matBrass);
            coil.position.set(0, 0.08 * S, 0.34 * S + i * 0.13 * S);
            cannonGrp.add(coil);
            coilGeo.dispose();
        }

        const muzzleGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.034 * S, 0.05 * S], [0, 0.05 * S]], 12);
        muzzleGeo.rotateX(Math.PI * 0.5);
        const muzzleLens = makeMesh('laser_cannon_muzzle', muzzleGeo, matLaser, false);
        muzzleLens.position.set(0, 0.08 * S, 0.77 * S);
        cannonGrp.add(muzzleLens);
        muzzleGeo.dispose();
        cannonMuzzleHost = cannonGrp;
    }

    // ---- Articulated Skinned Arms, Stone Bracers, Asymmetric Buckler & Gauntlets ----
    const armRefs = {};
    const mittenRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFrame, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: L.rArmTop,
            rJoint: L.rArmJoint,
            rEnd: L.rArmEnd,
            radialSeg: 12,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 14,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        armRefs[side] = arm;

        const upperPlate = makeMesh(
            `upper_arm_stone_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * armorBulk, L.upperArmLen * 0.70, 0.21 * S * armorBulk, 0.03 * S, 2, 2.4)),
            matStone
        );
        upperPlate.position.set(0, -L.upperArmLen * 0.48, 0);
        arm.upperAttachFrame.add(upperPlate);

        const elbowGuard = makeMesh(
            `elbow_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, 0.13 * S, 0.19 * S * armorBulk, 0.025 * S, 2, 2.45)),
            matStoneDark
        );
        elbowGuard.position.set(0, -0.02 * S, -0.03 * S);
        arm.lowerAttachFrame.add(elbowGuard);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.16,
            yEndFrac: 0.88,
            clearance: 0.022 * S,
            flareTop: 0.016 * S,
            flareBot: 0.022 * S,
            radialSeg: 10
        });
        const bracer = makeMesh(`forearm_bracer_${side}`, bakeConvexEdgeHighlight(bracerGeo), matStone);
        arm.lowerAttachFrame.add(bracer);

        if (side === 'l') {
            const buckler = markNamedPart(makeMesh(
                'forearm_stone_buckler_l',
                bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, 0.30 * S, 0.022 * S, 2, 2.35)),
                matStoneDark
            ));
            buckler.position.set(L.rArmEnd + 0.06 * S, -L.lowerArmLen * 0.52, 0.02 * S);
            arm.lowerAttachFrame.add(buckler);

            mountSurfaceDecal('decal_buckler_rune_seal', buckler, runeSealMat, [0.22 * S, 0.22 * S], {
                face: '+x',
                shape: 'circle',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                parent: arm.lowerAttachFrame
            });
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStoneDark, {
            scale: S * 1.18 * armorBulk,
            lowerArmLen: L.lowerArmLen,
            isWristPivot: Boolean(handPivot),
            endRestRot: arm.endRestRot
        });
        mittenRefs[side] = mitten;

        if (mitten) {
            const knuckle = makeMesh(
                `gauntlet_knuckle_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * armorBulk, 0.12 * S, 0.15 * S * armorBulk, 0.022 * S, 2, 2.35)),
                matBrass
            );
            knuckle.position.set(mitten.gripLocalPos[0] + sgn * 0.03 * S, mitten.gripLocalPos[1] + 0.02 * S, mitten.gripLocalPos[2] + 0.02 * S);
            mitten.host.add(knuckle);
        }
    }

    // ---- Articulated Skinned Legs, Knee Pistons & Wide Dual-Toe Stabilizer Feet ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFrame, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: L.rLegTop,
            rJoint: L.rLegJoint,
            rEnd: L.rLegEnd,
            radialSeg: 12,
            isLeg: true,
            profile: 'anatomical_leg',
            origin: [sgn * L.hipHalfW, 0, 0],
            restAngleZDeg: 0,
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighPlate = makeMesh(
            `thigh_stone_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S * armorBulk, L.upperLegLen * 0.72, 0.27 * S * armorBulk, 0.035 * S, 2, 2.4)),
            matStone
        );
        thighPlate.position.set(0, -L.upperLegLen * 0.48, 0.015 * S);
        leg.upperAttachFrame.add(thighPlate);

        const kneeArmor = makeMesh(
            `knee_stone_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * armorBulk, 0.18 * S, 0.14 * S, 0.028 * S, 2, 2.35)),
            matStoneDark
        );
        kneeArmor.position.set(0, -0.02 * S, L.rLegJoint + 0.04 * S);
        leg.lowerAttachFrame.add(kneeArmor);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.18,
            yEndFrac: 0.90,
            clearance: 0.024 * S,
            flareTop: 0.014 * S,
            flareBot: 0.032 * S,
            radialSeg: 10
        });
        const greave = makeMesh(`shin_greave_${side}`, bakeConvexEdgeHighlight(greaveGeo), matStone);
        leg.lowerAttachFrame.add(greave);

        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.upperAttachFrame,
            [sgn * (L.rLegTop + 0.035 * S), -L.upperLegLen * 0.56, -0.06 * S],
            leg.lowerAttachFrame,
            [sgn * (L.rLegJoint + 0.03 * S), -L.lowerLegLen * 0.44, -0.06 * S],
            [0.032 * S, 0.018 * S],
            { cylinder: matFrame, rod: matBrass }
        );

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footOrigin = footPivot ? [0, 0, 0] : leg.endInAttachFrame;

        const footGrp = makeGroup(`foot_assembly_${side}`);
        footGrp.position.set(footOrigin[0], footOrigin[1], footOrigin[2]);
        footHost.add(footGrp);

        const ankleRingGeo = makeLatheProfile([[0, 0], [L.rAnkle * 1.25, 0], [L.rAnkle * 1.18, 0.06 * S], [0, 0.06 * S]], 12);
        const ankleRing = makeMesh(`ankle_collar_${side}`, ankleRingGeo, matBrass);
        ankleRing.position.set(0, -0.03 * S, 0);
        footGrp.add(ankleRing);
        ankleRingGeo.dispose();

        const footSole = makeMesh(
            `foot_base_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * armorBulk, L.soleH, 0.34 * S, 0.028 * S, 2, 2.45)),
            matStoneDark
        );
        footSole.position.set(0, -L.soleH * 0.5, 0.02 * S);
        footGrp.add(footSole);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(
                `foot_toe_${side}_${tSgn > 0 ? 'in' : 'out'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S * armorBulk, L.soleH * 0.72, 0.16 * S, 0.02 * S, 2, 2.35)),
                matStone
            );
            toe.position.set(tSgn * 0.075 * S * armorBulk, -L.soleH * 0.64, 0.20 * S);
            footGrp.add(toe);
        }

        const heelSpur = makeMesh(
            `foot_heel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, L.soleH * 0.68, 0.14 * S, 0.02 * S, 2, 2.35)),
            matStone
        );
        heelSpur.position.set(0, -L.soleH * 0.66, -0.16 * S);
        footGrp.add(heelSpur);
    }

    // ---- Standard & Role-Specific Hardware Sockets ----
    if (mittenRefs.r) {
        addSocket('hand_r', mittenRefs.r.host, mittenRefs.r.gripLocalPos, armRefs.r.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
        });
    }
    if (mittenRefs.l) {
        addSocket('hand_l', mittenRefs.l.host, mittenRefs.l.gripLocalPos, armRefs.l.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headW * 0.5, headRz: L.headD * 0.5, hairCrownExpand: 0 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, upperMidY, -L.torsoD * 0.50 - 0.19 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: L.armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.68, trunk.toUpperTorsoY(L.torsoH + 0.14 * S), 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_1', thrusterPivots.l, [0, -0.18 * S, -0.04 * S], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', thrusterPivots.r, [0, -0.18 * S, -0.04 * S], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    if (cannonMuzzleHost) {
        addSocket('custom_laser_muzzle', cannonMuzzleHost, [0, 0.08 * S, 0.84 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        addSocket('custom_laser_muzzle', corePivot, [0, 0, 0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // ---- Analytical Physics Colliders ----
    addAutoCollider(animGroup, { name: 'col_golem_character', type: 'capsule', parentNode: trunk.hipsPivot, layer: 'character' });
    addAutoCollider(chestMonolith, { name: 'col_golem_torso', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'character' });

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
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}