// Asset: steampunk_mechanical_warhorse | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Steampunk Mechanical War-Horse: brass & cast-iron clockwork steed with boiler core, articulated legs, and saddle rig.

export const meta = {
    id: 'steampunk_mechanical_warhorse',
    name: 'Steampunk Mechanical War-Horse',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'horse', 'steampunk', 'mechanical', 'clockwork', 'warhorse', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_brass', options: ['imperial_brass', 'ironclad_soot', 'aether_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.52, min: 1.36, max: 1.68, step: 0.06 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Brass Charger', values: { colorway: 'imperial_brass', accentColor: '', bodyLength: 1.52, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Automaton Frame', values: { colorway: 'ironclad_soot', accentColor: '', bodyLength: 1.36, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Aether War-Steed', values: { colorway: 'aether_copper', accentColor: '', bodyLength: 1.68, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Furnace Charger', values: { colorway: 'ironclad_soot', accentColor: '#00E5FF', bodyLength: 1.54, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Courier Steam Courser', values: { colorway: 'aether_copper', accentColor: '#FF9E2C', bodyLength: 1.58, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['clockwork_cavalry_knight', 'steam_powered_lance', 'victorian_steam_stable', 'brass_aether_carriage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'ironclad_soot', 'aether_copper'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.68, 1.52);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, armorTier, nightMode, scale: S });

    const PALETTES = {
        imperial_brass: { chassis: '#B87B3A', frame: '#363C45', brass: '#D8AA52', leather: '#5E3822', cloth: '#8B3A3A', core: '#FF9E2C' },
        ironclad_soot: { chassis: '#474F5B', frame: '#262B33', brass: '#C49547', leather: '#472D1F', cloth: '#3B4D5E', core: '#FF7A24' },
        aether_copper: { chassis: '#9E5438', frame: '#2E343E', brass: '#DFB664', leather: '#573620', cloth: '#2D6059', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.35 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.50 * S,
        neckH: 0.58 * S,
        neckFwd: 0.37 * S,
        headPitchRad: 0.82
    });

    const matChassis = makeMat('mat_warhorse_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_warhorse_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.58, metalness: 0.44, hdrMetalness: 0.76, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_warhorse_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_warhorse_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_warhorse_cloth', 'wood_natural', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_warhorse_rubber', 'stone_mineral', {
        color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_warhorse_glass', 'glass_clear', {
        color: '#A9DCF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_warhorse_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalGauge = makeCanvasDecal('decal_steam_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F5EAD3';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#2C2620';
            ctx.lineWidth = i % 2 === 0 ? w * 0.024 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#B8292F';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.45) * r * 0.66, cy + Math.sin(-0.45) * r * 0.66);
        ctx.stroke();
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B2818';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.06,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matDecalCrest = makeCanvasDecal('decal_warhorse_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.fillStyle = '#F2C96B';
            ctx.save();
            ctx.translate(cx + Math.cos(ang) * r * 0.82, cy + Math.sin(ang) * r * 0.82);
            ctx.rotate(ang);
            ctx.fillRect(-w * 0.06, -w * 0.045, w * 0.12, w * 0.09);
            ctx.restore();
        }
        ctx.fillStyle = '#2A231C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F2C96B';
        ctx.font = `bold ${Math.round(w * 0.18)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', cx, cy, r * 0.82);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.36 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_warhorse_chassis) matByName.mat_warhorse_chassis.color.set(p.chassis);
        if (matByName.mat_warhorse_frame) matByName.mat_warhorse_frame.color.set(p.frame);
        if (matByName.mat_warhorse_brass) matByName.mat_warhorse_brass.color.set(p.brass);
        if (matByName.mat_warhorse_leather) matByName.mat_warhorse_leather.color.set(p.leather);
        if (matByName.mat_warhorse_cloth) matByName.mat_warhorse_cloth.color.set(p.cloth);
        if (matByName.mat_warhorse_core) {
            matByName.mat_warhorse_core.color.set(c);
            setDayEmissive(matByName.mat_warhorse_core, c, 0.35);
            setNightEmissive(matByName.mat_warhorse_core, c, 1.45);
        }
        if (matByName.decal_steam_gauge) {
            setNightEmissive(matByName.decal_steam_gauge, c, 0.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.035 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.03, sternalKeel: 0.14, bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('warhorse_torso', torsoSpec.makeTorsoGeo(), matChassis));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral boiler underbelly plate + furnace glow louvers
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.56, 0.022 * S, 1.45, 0.25, { segX: 6, segY: 3, oval: 0.45 });
    const bellyPlate = markNamedPart(makeMesh('warhorse_boiler_belly', bellyPatchGeo, matFrame));
    bellyPlate.position.set(0, sMid.botY + 0.014 * S, L.saddleZ);
    bellyPlate.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPlate);
    bellyPatchGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Sculpted shoulder & haunch mechanical domes (static on bodyPivot)
        const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ, sgn * Math.PI * 0.44, -0.012 * S);
        const shGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.26 * S, 0.045 * S, 2, 2.4);
        const shPlate = makeMesh(`shoulder_housing_${side}`, shGeo, matChassis);
        shPlate.position.set(...shFrame.pos);
        shPlate.rotation.set(0, sgn * 0.14, sgn * -0.18);
        bodyPivot.add(shPlate);
        shGeo.dispose();
        blendSeamNormals(shPlate, null, torsoMesh, null, 0.08 * S);

        const haFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ, sgn * Math.PI * 0.46, -0.012 * S);
        const haGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.28 * S, 0.05 * S, 2, 2.4);
        const haPlate = makeMesh(`haunch_housing_${side}`, haGeo, matChassis);
        haPlate.position.set(...haFrame.pos);
        haPlate.rotation.set(0, sgn * -0.14, sgn * -0.16);
        bodyPivot.add(haPlate);
        haGeo.dispose();
        blendSeamNormals(haPlate, null, torsoMesh, null, 0.08 * S);

        // Exposed brass clockwork drive gears at shoulder & hip hubs
        const rGearFront = 0.095 * S;
        const gearFrontGeo = makeBeveledExtrude(makeCogPoints(10, rGearFront, rGearFront * 0.76, 0.46), 0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
        const gearFront = markNamedPart(makeMesh(`shoulder_gear_${side}`, gearFrontGeo, matBrass));
        gearFront.position.set(sgn * (sFront.rx + 0.016 * S), sFront.cy - 0.04 * S, L.frontZ);
        bodyPivot.add(gearFront);
        gearFrontGeo.dispose();

        const rGearRear = 0.105 * S;
        const gearRearGeo = makeBeveledExtrude(makeCogPoints(12, rGearRear, rGearRear * 0.78, 0.44), 0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });
        const gearRear = markNamedPart(makeMesh(`haunch_gear_${side}`, gearRearGeo, matBrass));
        gearRear.position.set(sgn * (sRear.rx + 0.016 * S), sRear.cy - 0.02 * S, L.rearZ);
        bodyPivot.add(gearRear);
        gearRearGeo.dispose();

        // Recessed glowing boiler furnace vents along lower flank
        for (let i = 0; i < 3; i++) {
            const zVent = L.saddleZ + (i - 1) * 0.13 * S;
            const vPt = torsoSpec.evalSurfaceAt(zVent, sgn * Math.PI * 0.62, 0.002 * S);
            const ventCoreGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.072 * S, 0.008 * S, 1, 2.2);
            const ventCore = makeMesh(`boiler_vent_core_${side}_${i}`, ventCoreGeo, matCore);
            ventCore.position.set(...vPt);
            bodyPivot.add(ventCore);
            ventCoreGeo.dispose();

            const ventBarGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.082 * S, 0.004 * S, 1, 2.2);
            const ventBar = makeMesh(`boiler_vent_bar_${side}_${i}`, ventBarGeo, matBrass);
            ventBar.position.set(vPt[0] + sgn * 0.008 * S, vPt[1], vPt[2]);
            bodyPivot.add(ventBar);
            ventBarGeo.dispose();
        }
    }

    // Chest breastplate & heraldic MK-IV gear badge
    const chestZ = L.halfL * 0.72;
    const sChest = torsoSpec.evalAtZ(chestZ);
    const chestPlateGeo = makeRoundedBox(sChest.rx * 1.48, sChest.ry * 1.15, 0.11 * S, 0.032 * S, 2, 2.4);
    const chestPlate = markNamedPart(makeMesh('warhorse_breastplate', chestPlateGeo, matBrass));
    chestPlate.position.set(0, sChest.cy - 0.02 * S, chestZ + 0.055 * S);
    chestPlate.rotation.set(0.18, 0, 0);
    bodyPivot.add(chestPlate);
    chestPlateGeo.dispose();
    mountSurfaceDecal('warhorse_chest_crest', chestPlate, matDecalCrest, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chestPlate
    });

    // Neck, dorsal brass mane plates & ventral throat pistons
    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.215 * S, craniumH: 0.235 * S, snoutW: 0.118 * S, snoutH: 0.122 * S, snoutDrop: 0.034 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFrame, {
        scale: S, name: 'warhorse_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.168 * S, rMid: 0.138 * S, rTip: 0.098 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 5; i++) {
        const u = 0.16 + i * 0.16;
        const info = neckRes.evalNeckAt(u, 0.014 * S);
        const maneGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.096 * S, 0.012 * S, 2, 2.3);
        const manePlate = makeMesh(`neck_mane_plate_${i}`, maneGeo, i % 2 === 0 ? matBrass : matChassis);
        manePlate.position.set(...info.localPos);
        manePlate.rotation.set(-0.32, 0, 0);
        info.bone.add(manePlate);
        maneGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.24;
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S);
        const throatGeo = makeRoundedBox(0.115 * S, 0.034 * S, 0.072 * S, 0.010 * S, 1, 2.3);
        const throatPlate = makeMesh(`neck_throat_plate_${i}`, throatGeo, matBrass);
        throatPlate.position.set(...tInfo.localPos);
        throatPlate.rotation.set(tInfo.rotX, 0, 0);
        tInfo.bone.add(throatPlate);
        throatGeo.dispose();
    }

    // Articulated Head & Craniofacial Mechanics
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-42, 42], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitchRad, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('warhorse_head', makeCreatureHeadLoft(headSpec), matChassis));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChassis, trim: matBrass, nostril: matFrame
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', irisColor: coreHex, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    // Counter-pitched mechanical ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 50, -0.008 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_swivel', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-15, 15] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, [-L.headPitchRad * 0.78, sgn * 0.18, sgn * -0.12]);
        const earGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0.012 * S], [0.036 * S, 0.055 * S], [0.018 * S, 0.125 * S], [0, 0.155 * S]
        ], 10, [0.75, 1.0, 1.15]);
        const earMesh = makeMesh(`warhorse_ear_${side}`, earGeo, matBrass);
        earOff.add(earMesh);
        earGeo.dispose();

        // Brass bridle cheek-rings
        const bridlePt = evalCreatureHeadPoint(headSpec, 0.74, sgn * 90, 0.006 * S);
        const ringGeo = makeLatheProfile([
            [0, -0.012 * S], [0.032 * S, -0.012 * S], [0.036 * S, 0], [0.032 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const ringMesh = makeMesh(`bridle_ring_${side}`, ringGeo, matBrass);
        ringMesh.position.set(...bridlePt);
        ringMesh.rotation.set(0, 0, Math.PI * 0.5);
        headOffset.add(ringMesh);
        ringGeo.dispose();
    }

    // Conformed brass chamfron (starts below brow lamp so it never swallows headlamp)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.26, tEnd: 0.88, clearance: 0.012 * S, spanAngleDeg: 74, thickness: 0.014 * S, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('warhorse_chamfron', chamfronGeo, matBrass)));
        chamfronGeo.dispose();
    }

    // Forehead brass headlamp with glowing core & glass lens
    const lampPt = evalCreatureHeadPoint(headSpec, 0.18, 0, 0.038 * S);
    const rLamp = 0.038 * S;
    const lampHousingGeo = makeLatheProfile([
        [0, -0.025 * S], [rLamp * 0.9, -0.025 * S], [rLamp * 1.12, 0.015 * S], [rLamp * 1.05, 0.032 * S], [0, 0.032 * S]
    ], 14);
    const lampHousing = markNamedPart(makeMesh('warhorse_headlamp', lampHousingGeo, matBrass));
    lampHousing.position.set(...lampPt);
    lampHousing.rotation.set(Math.PI * 0.5 - 0.35, 0, 0);
    headOffset.add(lampHousing);
    lampHousingGeo.dispose();

    const lampCoreGeo = makeLatheProfile([
        [0, 0.016 * S], [rLamp * 0.78, 0.016 * S], [rLamp * 0.65, 0.036 * S], [0, 0.040 * S]
    ], 12);
    const lampCore = makeMesh('warhorse_headlamp_core', lampCoreGeo, matCore);
    lampHousing.add(lampCore);
    lampCoreGeo.dispose();

    const lampGlassGeo = makeLatheProfile([
        [0, 0.028 * S], [rLamp * 0.92, 0.028 * S], [rLamp * 0.76, 0.048 * S], [0, 0.054 * S]
    ], 12);
    const lampGlass = makeMesh('warhorse_headlamp_lens', lampGlassGeo, matGlass);
    lampHousing.add(lampGlass);
    lampGlassGeo.dispose();

    // 4 Articulated Digitigrade Mechanical Legs (Strict +X Sign Law)
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matFrame, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.112 * S, rJoint: 0.074 * S, rEnd: 0.056 * S,
                chubbyFlare: 0.18, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`, ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Brass knee/hock mechanical joint bolt
            const rJointCap = 0.052 * S;
            const jointCapGeo = makeLatheProfile([
                [0, -0.064 * S], [rJointCap, -0.064 * S], [rJointCap * 1.1, 0], [rJointCap, 0.064 * S], [0, 0.064 * S]
            ], 12);
            const jointCap = makeMesh(`knee_bolt_${prefix}${side}`, jointCapGeo, matBrass);
            jointCap.rotation.set(0, 0, Math.PI * 0.5);
            leg.lowerAttachFrame.add(jointCap);
            jointCapGeo.dispose();

            // Conformed armored shin greave when armorTier >= 2
            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 12
                });
                const greave = makeMesh(`shin_greave_${prefix}${side}`, greaveGeo, matChassis);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }

            // Sculpted iron-shod equine hoof
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matFrame, claw: matBrass, trim: matRubber
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // Articulated Braided Copper-Cable Tail + Brass Finial
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFrame, {
        scale: S, style: 'terrestrial', name: 'warhorse_tail',
        points: [[0, 0, 0], [0, -0.18 * S, -0.16 * S], [0, -0.46 * S, -0.22 * S]],
        radii: [0.044 * S, 0.062 * S, 0.026 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 28], y: [-32, 32] } });
    }
    const tailTipGeo = makeLatheProfile([
        [0, 0.015 * S], [0.034 * S, 0], [0.048 * S, -0.05 * S], [0.024 * S, -0.11 * S], [0, -0.135 * S]
    ], 10);
    const tailTip = makeMesh('warhorse_tail_finial', tailTipGeo, matBrass);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Saddle, Twin Steam Exhausts, Hero Asymmetric Bedroll & Left Pressure Gauge
    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.23 * S, L.saddleZ + 0.23 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_saddle', saddlePadGeo, matLeather)));
        saddlePadGeo.dispose();

        // Pommel & cantle outside the +/-0.14*S rider seat clearance zone
        const pomPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.032 * S);
        const pomGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.065 * S, 0.018 * S, 2, 2.4);
        const pommel = makeMesh('warhorse_pommel', pomGeo, matBrass);
        pommel.position.set(...pomPt);
        pommel.rotation.set(-0.22, 0, 0);
        bodyPivot.add(pommel);
        pomGeo.dispose();

        const canPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.21 * S, 0, 0.036 * S);
        const canGeo = makeRoundedBox(0.26 * S, 0.088 * S, 0.068 * S, 0.020 * S, 2, 2.4);
        const cantle = makeMesh('warhorse_cantle', canGeo, matBrass);
        cantle.position.set(...canPt);
        cantle.rotation.set(0.28, 0, 0);
        bodyPivot.add(cantle);
        canGeo.dispose();

        // Asymmetric Hero Accent #1: Right-flank conformed expedition bedroll
        buildSaddleBedroll('warhorse_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Asymmetric Hero Accent #2: Left-flank brass steam pressure gauge drum + circular dial
        const gaugeFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.25 * S, Math.PI * 0.44, 0.032 * S);
        const rGauge = 0.068 * S;
        const gaugeDrumGeo = makeLatheProfile([
            [0, -0.055 * S], [rGauge * 0.92, -0.055 * S], [rGauge, -0.042 * S],
            [rGauge, 0.038 * S], [rGauge * 0.94, 0.046 * S], [0, 0.046 * S]
        ], 16);
        const gaugeDrum = markNamedPart(makeMesh('warhorse_pressure_gauge_l', gaugeDrumGeo, matBrass));
        gaugeDrum.position.set(...gaugeFrame.pos);
        gaugeDrum.rotation.set(0, 0, -Math.PI * 0.5);
        bodyPivot.add(gaugeDrum);
        gaugeDrumGeo.dispose();

        mountSurfaceDecal('warhorse_gauge_dial_l', gaugeDrum, matDecalGauge, [rGauge * 1.66, rGauge * 1.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: gaugeDrum
        });

        // Twin rear brass steam exhaust stacks (well aft of riderSeatZ)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pipeStart = torsoSpec.evalSurfaceAt(L.rearZ + 0.10 * S, sgn * Math.PI * 0.48, -0.015 * S);
            const pipeMid = [sgn * (sRear.rx + 0.08 * S), sRear.cy + 0.14 * S, L.rearZ - 0.06 * S];
            const pipeTop = [sgn * (sRear.rx + 0.05 * S), sRear.topY + 0.22 * S, L.rearZ - 0.14 * S];
            const pipeGeo = makeTaperedTube([pipeStart, pipeMid, pipeTop], [0.032 * S, 0.028 * S, 0.034 * S], 14, 10, { capEnds: true });
            const pipeMesh = markNamedPart(makeMesh(`steam_exhaust_${side}`, pipeGeo, matBrass));
            bodyPivot.add(pipeMesh);
            pipeGeo.dispose();

            const emberGeo = makeLatheProfile([
                [0, -0.01 * S], [0.022 * S, -0.01 * S], [0.020 * S, 0.012 * S], [0, 0.014 * S]
            ], 10);
            const emberMesh = makeMesh(`steam_exhaust_ember_${side}`, emberGeo, matCore);
            emberMesh.position.set(pipeTop[0], pipeTop[1] + 0.004 * S, pipeTop[2]);
            bodyPivot.add(emberMesh);
            emberGeo.dispose();
        }
    }

    // Heavy Tier-3 Flank Barding & Croup Armor Skirt
    if (armorTier >= 3) {
        const bardingGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.12 * S, L.saddleZ - 0.22 * S, {
            thickness: 0.018 * S, clearance: 0.014 * S, spanAngleDeg: 136
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_croup_barding', bardingGeo, matBrass)));
        bardingGeo.dispose();

        const peytralGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ + 0.24 * S, L.frontZ + 0.12 * S, {
            thickness: 0.018 * S, clearance: 0.014 * S, spanAngleDeg: 132
        });
        bodyPivot.add(markNamedPart(makeMesh('warhorse_peytral_barding', peytralGeo, matBrass)));
        peytralGeo.dispose();
    }

    // Mandatory Sockets & Swinging Stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapGeo = makeRoundedBox(0.016 * S, 0.28 * S, 0.032 * S, 0.005 * S, 1, 2.4);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.028 * S, 0.10 * S, 0.086 * S, 0.010 * S, 1, 2.6);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matBrass);
        iron.position.set(0, -0.31 * S, 0);
        stPivot.add(iron);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.04 * S, L.headLen * 0.74], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.04 * S), sRear.cy + 0.08 * S, L.saddleZ - 0.24 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addSocket('head_top', headOffset, [0, 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_warhorse_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_warhorse_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4))
        }
    });
}