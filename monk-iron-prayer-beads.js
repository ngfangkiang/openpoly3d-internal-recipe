// Asset: monk_iron_prayer_beads | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'monk_iron_prayer_beads',
    name: 'Monk Iron Prayer Beads',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'monk', 'prayer_beads', 'mala', 'iron', 'martial_arts', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'bronze_temple', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        loopHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        beadCount: { type: 'integer', group: 'structure', default: 12, min: 10, max: 16, step: 2 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Temple Mala', values: { finish: 'forged_iron', accentColor: '', loopHeight: 0.62, beadCount: 12, hasSilkTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Wrist Beads', values: { finish: 'forged_iron', accentColor: '', loopHeight: 0.48, beadCount: 10, hasSilkTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grandmaster Heavy Mala', values: { finish: 'bronze_temple', accentColor: '', loopHeight: 0.78, beadCount: 16, hasSilkTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spirit Seal Mala', values: { finish: 'obsidian_jade', accentColor: '#00E5FF', loopHeight: 0.66, beadCount: 12, hasSilkTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Battle-Forged Heavy Loop', values: { finish: 'bronze_temple', accentColor: '#FF9E2C', loopHeight: 0.56, beadCount: 14, hasSilkTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'shaolin_iron_staff', 'jade_lotus_amulet', 'monk_straw_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'bronze_temple', 'obsidian_jade'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const loopHeight = clamp(options.loopHeight, 0.48, 0.78, 0.62);
    const beadCount = clampInt(options.beadCount, 10, 16, 12);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, loopHeight, beadCount, hasSilkTassel, nightMode, scale: S });

    const rarityMap = { forged_iron: 'rare', bronze_temple: 'legendary', obsidian_jade: 'epic' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare' });

    const PALETTES = {
        forged_iron: { iron: '#3A414A', brass: '#D4A24C', core: '#262B33', cord: '#6E563B', grip: '#5A3A22', wood: '#9C6B3F', tassel: '#C93B4B', glow: '#FF9E2C' },
        bronze_temple: { iron: '#7C5D3B', brass: '#E2B45A', core: '#3B2C1E', cord: '#5E462E', grip: '#4E311C', wood: '#8B5A2B', tassel: '#B83232', glow: '#FFB84D' },
        obsidian_jade: { iron: '#2A2F38', brass: '#9FB4C2', core: '#1B2028', cord: '#454C56', grip: '#342A36', wood: '#6A5344', tassel: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBeadBase = clamp(0.056 - (beadCount - 12) * 0.0022, 0.045, 0.062, 0.056);
    const L = strictLayout({
        S,
        beadCount,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        yokeH: 0.095 * S,
        rYoke: 0.068 * S,
        yokeThickX: 0.072 * S,
        loopH: loopHeight * S,
        loopHalfZ: loopHeight * 0.44 * S,
        rBead: rBeadBase * S,
        rCrownBead: rBeadBase * 1.26 * S,
        rCord: 0.015 * S,
        rSpacer: rBeadBase * 0.56 * S,
        rRivet: 0.0085 * S
    });

    const matIron = makeMat('mat_bead_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bead_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_bead_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matCord = makeMat('mat_bead_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGrip = makeMat('mat_bead_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_bead_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matTassel = makeMat('mat_bead_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSeal = makeMat('mat_bead_seal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bead_iron) matByName.mat_bead_iron.color.set(p.iron);
        if (matByName.mat_bead_brass) matByName.mat_bead_brass.color.set(p.brass);
        if (matByName.mat_bead_core) matByName.mat_bead_core.color.set(p.core);
        if (matByName.mat_bead_cord) matByName.mat_bead_cord.color.set(p.cord);
        if (matByName.mat_bead_grip) matByName.mat_bead_grip.color.set(p.grip);
        if (matByName.mat_bead_wood) matByName.mat_bead_wood.color.set(p.wood);
        if (matByName.mat_bead_tassel) matByName.mat_bead_tassel.color.set(p.tassel);
        if (matByName.mat_bead_seal) {
            matByName.mat_bead_seal.color.set(g);
            setDayEmissive(matByName.mat_bead_seal, g, 0.32);
            setNightEmissive(matByName.mat_bead_seal, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matSeal }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const yokeY = gripRes.topY + L.yokeH * 0.42;

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGrip * 1.45, 0], [L.rGrip * 1.85, 0.014 * S],
        [L.rGrip * 2.15, 0.028 * S], [L.rGrip * 1.65, 0.044 * S], [0, 0.044 * S]
    ], 14), 0.14);
    const lotusCollar = markNamedPart(makeMesh('guru_lotus_collar', collarGeo, matBrass));
    lotusCollar.position.set(0, gripRes.topY - 0.012 * S, 0);
    animGroup.add(lotusCollar);
    collarGeo.dispose();

    const yokeW = L.rYoke * 1.18;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-yokeW * 0.72, -L.yokeH * 0.46], [yokeW * 0.72, -L.yokeH * 0.46],
        [yokeW * 1.05, 0], [yokeW * 0.88, L.yokeH * 0.44],
        [0, L.yokeH * 0.56], [-yokeW * 0.88, L.yokeH * 0.44], [-yokeW * 1.05, 0]
    ], L.yokeThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
    const guruYoke = markNamedPart(makeMesh('guru_bead_yoke', yokeGeo, matCore));
    guruYoke.position.set(0, yokeY, 0);
    animGroup.add(guruYoke);
    yokeGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rYoke * 0.74, -0.008 * S], [L.rYoke * 0.80, 0.004 * S],
        [L.rYoke * 0.68, 0.016 * S], [0, 0.016 * S]
    ], 16), 0.12);
    const bezelL = markNamedPart(makeMesh('guru_bezel_l', bezelGeo, matBrass));
    bezelL.rotation.z = -Math.PI * 0.5;
    bezelL.position.set(L.yokeThickX * 0.46, yokeY, 0);
    animGroup.add(bezelL);
    const bezelR = markNamedPart(makeMesh('guru_bezel_r', bezelGeo, matBrass));
    bezelR.rotation.z = Math.PI * 0.5;
    bezelR.position.set(-L.yokeThickX * 0.46, yokeY, 0);
    animGroup.add(bezelR);
    bezelGeo.dispose();

    const sealDecalMat = makeCanvasDecal('mat_guru_medallion', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let p = 0; p < 8; p++) {
            const ang = (p / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.5);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.34);
            ctx2d.quadraticCurveTo(w * 0.08, -w * 0.20, 0, -w * 0.10);
            ctx2d.quadraticCurveTo(-w * 0.08, -w * 0.20, 0, -w * 0.34);
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });

    const decalDiam = L.rYoke * 1.18;
    mountSurfaceDecal('guru_seal_decal_l', bezelL, sealDecalMat, [decalDiam, decalDiam], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('guru_seal_decal_r', bezelR, sealDecalMat, [decalDiam, decalDiam], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, yokeY + L.yokeH * 0.48, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.16);
    corePivot.add(makeMesh('guru_spirit_core', coreGemGeo, matSeal, false));
    coreGemGeo.dispose();

    const loopBaseY = yokeY + L.yokeH * 0.26;
    const loopCenterY = loopBaseY + L.loopH * 0.5;
    const loopRadiusY = L.loopH * 0.5;
    const evalLoopPos = (theta) => {
        const pinch = 0.86 + 0.16 * Math.sin(theta * 0.5);
        const z = Math.sin(theta) * L.loopHalfZ * pinch;
        const y = loopCenterY - Math.cos(theta) * loopRadiusY;
        return [0, y, z];
    };
    const evalLoopTan = (theta) => {
        const dt = 0.02;
        const a = evalLoopPos(theta - dt);
        const b = evalLoopPos(theta + dt);
        const v = new THREE.Vector3(0, b[1] - a[1], b[2] - a[2]).normalize();
        return v;
    };

    const cordPts = [];
    const cordSteps = 32;
    for (let i = 0; i < cordSteps; i++) {
        cordPts.push(evalLoopPos((i / cordSteps) * Math.PI * 2));
    }
    const cordGeo = makeTaperedTube(cordPts, L.rCord, { tubularSeg: 36, radialSeg: 8, closed: true, normalHint: [1, 0, 0] });
    const cordMesh = markNamedPart(makeMesh('prayer_bead_cord', cordGeo, matCord));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const makeBeadGeo = (rVal, isHero) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -rVal * 0.94],
        [rVal * 0.44, -rVal * 0.92],
        [rVal * 0.78, -rVal * 0.66],
        [rVal * 0.98, -rVal * 0.26],
        [rVal * (isHero ? 1.06 : 1.02), 0],
        [rVal * 0.98, rVal * 0.26],
        [rVal * 0.78, rVal * 0.66],
        [rVal * 0.44, rVal * 0.92],
        [0, rVal * 0.94]
    ], isHero ? 16 : 14), 0.14);

    const stdBeadGeo = makeBeadGeo(L.rBead, false);
    const crownBeadGeo = makeBeadGeo(L.rCrownBead, true);
    const spacerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rSpacer * 0.88, -0.008 * S], [L.rSpacer * 1.04, 0],
        [L.rSpacer * 0.88, 0.008 * S], [0, 0.008 * S]
    ], 10), 0.12);
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.rBead * 0.26], [L.rBead * 1.09, -L.rBead * 0.24], [L.rBead * 1.13, 0],
        [L.rBead * 1.09, L.rBead * 0.24], [0, L.rBead * 0.26]
    ], 14), 0.16);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const upAxis = new THREE.Vector3(0, 1, 0);
    const tmpQuat = new THREE.Quaternion();
    const totalSlots = L.beadCount;
    const crownIdx = Math.round(totalSlots * 0.5);
    const sideFrontIdx = Math.round(totalSlots * 0.25);
    const sideBackIdx = Math.round(totalSlots * 0.75);
    let tagAnchorPos = [0, loopCenterY, L.loopHalfZ];

    for (let i = 1; i < totalSlots; i++) {
        const theta = (i / totalSlots) * Math.PI * 2;
        const pos = evalLoopPos(theta);
        const tan = evalLoopTan(theta);
        tmpQuat.setFromUnitVectors(upAxis, tan);

        const isCrown = i === crownIdx;
        const isSideCardinal = i === sideFrontIdx || i === sideBackIdx;
        const jitter = (rand() - 0.5) * 0.06;

        const beadMesh = makeMesh(isCrown ? 'iron_bead_crown' : `iron_bead_${i}`, isCrown ? crownBeadGeo : stdBeadGeo, matIron);
        beadMesh.position.set(pos[0], pos[1], pos[2]);
        beadMesh.quaternion.copy(tmpQuat);
        beadMesh.rotateY(jitter);
        if (isCrown || isSideCardinal) markNamedPart(beadMesh);
        animGroup.add(beadMesh);

        if (isSideCardinal) {
            const bandMesh = makeMesh(`cardinal_band_${i}`, bandGeo, matBrass);
            bandMesh.position.set(pos[0], pos[1], pos[2]);
            bandMesh.quaternion.copy(tmpQuat);
            animGroup.add(bandMesh);

            for (const sx of [-1, 1]) {
                const riv = makeMesh(`cardinal_rivet_${i}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(pos[0] + sx * L.rBead * 1.08, pos[1], pos[2]);
                animGroup.add(riv);
            }
            if (i === sideFrontIdx) tagAnchorPos = pos;
        }

        const midTheta = ((i - 0.5) / totalSlots) * Math.PI * 2;
        const midPos = evalLoopPos(midTheta);
        const midTan = evalLoopTan(midTheta);
        tmpQuat.setFromUnitVectors(upAxis, midTan);
        const sp = makeMesh(`bead_spacer_${i}`, spacerGeo, matBrass);
        sp.position.set(midPos[0], midPos[1], midPos[2]);
        sp.quaternion.copy(tmpQuat);
        animGroup.add(sp);
    }

    const lastSpacerTheta = ((totalSlots - 0.5) / totalSlots) * Math.PI * 2;
    const lastSpacerPos = evalLoopPos(lastSpacerTheta);
    tmpQuat.setFromUnitVectors(upAxis, evalLoopTan(lastSpacerTheta));
    const lastSp = makeMesh(`bead_spacer_${totalSlots}`, spacerGeo, matBrass);
    lastSp.position.set(lastSpacerPos[0], lastSpacerPos[1], lastSpacerPos[2]);
    lastSp.quaternion.copy(tmpQuat);
    animGroup.add(lastSp);

    stdBeadGeo.dispose();
    crownBeadGeo.dispose();
    spacerGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();

    const crownPos = evalLoopPos(Math.PI);
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCrownBead * 0.72, 0], [L.rCrownBead * 0.86, 0.018 * S],
        [L.rCrownBead * 0.52, 0.044 * S], [L.rCrownBead * 0.26, 0.062 * S], [0, 0.068 * S]
    ], 14), 0.16);
    const crownCap = markNamedPart(makeMesh('crown_lotus_finial', crownCapGeo, matBrass));
    crownCap.position.set(0, crownPos[1] + L.rCrownBead * 0.68, crownPos[2]);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
    const crownGem = makeMesh('crown_spirit_gem', crownGemGeo, matSeal, false);
    crownGem.position.set(0, crownPos[1] + L.rCrownBead * 0.68 + 0.072 * S, crownPos[2]);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    const tagRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const tagRing = makeMesh('sutra_tag_ring', tagRingGeo, matBrass);
    tagRing.rotation.y = Math.PI * 0.5;
    tagRing.position.set(0, tagAnchorPos[1] - L.rBead * 0.15, tagAnchorPos[2] + L.rBead * 1.04);
    animGroup.add(tagRing);
    tagRingGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0], [0.022 * S, 0], [0.026 * S, -0.092 * S],
        [0, -0.108 * S], [-0.026 * S, -0.092 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const sutraTag = markNamedPart(makeMesh('asymmetric_sutra_tag', tagGeo, matWood));
    sutraTag.position.set(0, tagAnchorPos[1] - L.rBead * 0.18 - 0.014 * S, tagAnchorPos[2] + L.rBead * 1.08);
    sutraTag.rotation.x = 0.14;
    animGroup.add(sutraTag);
    tagGeo.dispose();

    const sutraDecalMat = makeCanvasDecal('mat_sutra_script', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.wood;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#2B1B10';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('禅', w * 0.5, h * 0.36, w * 0.72);
        ctx2d.fillText('铁', w * 0.5, h * 0.70, w * 0.72);
    }, { width: 128, height: 256, roughness: 0.70, metalness: 0.04 });
    mountSurfaceDecal('sutra_tag_decal', sutraTag, sutraDecalMat, [0.036 * S, 0.076 * S], { face: '+x', surfaceOffset: 0.004 * S, parent: animGroup });

    if (hasSilkTassel) {
        const bellCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.028 * S, -0.018 * S], [0.034 * S, -0.036 * S], [0, -0.036 * S]
        ], 12), 0.14);
        const bellCap = markNamedPart(makeMesh('tassel_lotus_bell', bellCapGeo, matBrass));
        bellCap.position.set(0, gripRes.pommelBottomY + 0.004 * S, 0);
        animGroup.add(bellCap);
        bellCapGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('monk_silk_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.145 * S, -0.016 * S]
        ], [0.018 * S, 0.026 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = crownPos[1] + L.rCrownBead * 0.68 + 0.095 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_prayer_beads_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}