// Asset: hero_ranger_slingshot | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Z muzzle)

export const meta = {
    id: 'hero_ranger_slingshot',
    name: 'Hero Ranger Slingshot',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'pouch_draw', 'energy_core'],
    sceneTags: ['weapon', 'slingshot', 'ranged', 'ranger', 'adventure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        forkSpan: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.28, step: 0.02 },
        hasWristBrace: { type: 'boolean', group: 'structure', default: true },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Ranger Slingshot', values: { rarity: 'legendary', accentColor: '', forkSpan: 0.22, hasWristBrace: true, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pocket Fork', values: { rarity: 'rare', accentColor: '', forkSpan: 0.16, hasWristBrace: false, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Launcher', values: { rarity: 'legendary', accentColor: '', forkSpan: 0.28, hasWristBrace: true, hasPommelTassel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Spirit Sling', values: { rarity: 'epic', accentColor: '#00E5FF', forkSpan: 0.24, hasWristBrace: true, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Field Sling', values: { rarity: 'epic', accentColor: '#FF9E2C', forkSpan: 0.26, hasWristBrace: false, hasPommelTassel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'ranger_stone_ammo_pouch', 'forest_scout_bow', 'stylized_target_dummy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeLatheProfile, makeCurvedPatch, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const forkSpan = clamp(options.forkSpan, 0.16, 0.28, 0.22);
    const hasWristBrace = options.hasWristBrace !== undefined ? Boolean(options.hasWristBrace) : true;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, forkSpan, hasWristBrace, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8B5E3C', leather: '#4D3321', rubber: '#C85A32', brass: '#B8C4D0', iron: '#3A414A', tassel: '#2F6FD6', ammo: '#7A828E', glow: '#2F81F7' },
        epic: { wood: '#6A4634', leather: '#3B2834', rubber: '#7B4FA3', brass: '#C2A068', iron: '#2A2E38', tassel: '#8E5AD6', ammo: '#6E7484', glow: '#A371F7' },
        legendary: { wood: '#9C6B3F', leather: '#5A3A22', rubber: '#D6453A', brass: '#D4A24C', iron: '#363D46', tassel: '#3B8C5A', ammo: '#858E9B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.20 * S,
        rGrip: 0.025 * S,
        forkHalfW: (forkSpan * 0.5) * S,
        forkBaseY: 0.105 * S,
        forkTipY: 0.305 * S,
        forkTipZ: 0.056 * S,
        rForkBase: 0.024 * S,
        rForkTip: 0.017 * S,
        throatW: 0.072 * S,
        throatH: 0.076 * S,
        throatD: 0.056 * S,
        pouchY: 0.285 * S,
        pouchZ: -0.095 * S,
        pouchHalfW: 0.036 * S,
        braceEndZ: -0.185 * S,
        braceY: -0.028 * S,
        braceHalfW: 0.068 * S
    });

    const matWood = makeMat('mat_slg_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matLeather = makeMat('mat_slg_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_slg_rubber', 'primary_surface', { color: pal.rubber, roughness: 0.52, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_slg_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_slg_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matTassel = makeMat('mat_slg_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAmmo = makeMat('mat_slg_ammo', 'stone_mineral', { color: pal.ammo, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matGem = makeMat('mat_slg_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_slg_wood) matByName.mat_slg_wood.color.set(p.wood);
        if (matByName.mat_slg_leather) matByName.mat_slg_leather.color.set(p.leather);
        if (matByName.mat_slg_rubber) matByName.mat_slg_rubber.color.set(p.rubber);
        if (matByName.mat_slg_brass) matByName.mat_slg_brass.color.set(p.brass);
        if (matByName.mat_slg_iron) matByName.mat_slg_iron.color.set(p.iron);
        if (matByName.mat_slg_tassel) matByName.mat_slg_tassel.color.set(p.tassel);
        if (matByName.mat_slg_gem) {
            matByName.mat_slg_gem.color.set(g);
            setDayEmissive(matByName.mat_slg_gem, g, 0.35);
            setNightEmissive(matByName.mat_slg_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'slingshot_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.034 * S, 0.011 * S, 2, 2.4));
    const palmBolster = makeMesh('grip_palm_bolster', bolsterGeo, matWood);
    palmBolster.position.set(0, 0.012 * S, -0.022 * S);
    animGroup.add(palmBolster);
    bolsterGeo.dispose();

    const throatY = gripRes.topY + 0.028 * S;
    const throatPts = [
        [-L.throatW * 0.42, -L.throatH * 0.48],
        [L.throatW * 0.42, -L.throatH * 0.48],
        [L.throatW * 0.56, L.throatH * 0.15],
        [L.throatW * 0.46, L.throatH * 0.52],
        [0, L.throatH * 0.34],
        [-L.throatW * 0.46, L.throatH * 0.52],
        [-L.throatW * 0.56, L.throatH * 0.15]
    ];
    const throatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(throatPts, L.throatD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.12);
    const throatMesh = markNamedPart(makeMesh('fork_throat_hub', throatGeo, matWood));
    throatMesh.position.set(0, throatY, 0.004 * S);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.throatW * 0.78, L.throatH * 0.58, L.throatD * 1.12, 0.010 * S, 2, 2.5));
    const tangMesh = makeMesh('fork_inner_tang', tangGeo, matIron);
    tangMesh.position.set(0, throatY - 0.012 * S, 0.004 * S);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.022 * S, 0.015 * S], [0.014 * S, 0.015 * S], [0.012 * S, 0.006 * S], [0, 0.006 * S]
    ], 16, null, 35);
    const frontBezel = makeMesh('throat_front_bezel', bezelGeo, matBrass);
    frontBezel.rotation.x = Math.PI * 0.5;
    frontBezel.position.set(0, throatY + 0.004 * S, L.throatD * 0.5 + 0.002 * S);
    animGroup.add(frontBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, throatY + 0.004 * S, L.throatD * 0.5 + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16);
    corePivot.add(makeMesh('slingshot_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const backRingGeo = new THREE.TorusGeometry(0.021 * S, 0.0045 * S, 8, 16);
    const backRing = makeMesh('throat_back_ring', backRingGeo, matBrass);
    backRing.position.set(0, throatY + 0.002 * S, -(L.throatD * 0.5) + 0.002 * S);
    animGroup.add(backRing);
    backRingGeo.dispose();

    const crestMat = makeCanvasDecal('mat_slg_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.72, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.28, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('throat_back_crest', throatMesh, crestMat, [0.036 * S, 0.036 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.046 * S, 0.011 * S, 2, 2.5));
    const collarGeo = makeLatheProfile([
        [0, -0.015 * S], [0.024 * S, -0.015 * S], [0.026 * S, 0], [0.024 * S, 0.015 * S], [0, 0.015 * S]
    ], 14, null, 35);
    const boltGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)), 0.14);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armPts = [
            [sx * 0.014 * S, throatY + 0.010 * S, 0.006 * S],
            [sx * (L.forkHalfW * 0.56), throatY + 0.068 * S, 0.024 * S],
            [sx * (L.forkHalfW * 0.96), throatY + 0.128 * S, 0.046 * S],
            [sx * L.forkHalfW, L.forkTipY, L.forkTipZ]
        ];
        const armGeo = makeTaperedTube(armPts, [L.rForkBase, L.rForkBase * 0.90, L.rForkTip * 1.05, L.rForkTip], 18, 14, {
            profile: 'round', capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`fork_arm_${tag}`, armGeo, matWood)));
        armGeo.dispose();

        const ribPts = [
            [sx * 0.028 * S, throatY + 0.016 * S, 0.008 * S],
            [sx * (L.forkHalfW * 0.66), throatY + 0.068 * S, 0.024 * S],
            [sx * (L.forkHalfW * 1.04), throatY + 0.128 * S, 0.044 * S],
            [sx * (L.forkHalfW * 1.02), L.forkTipY - 0.014 * S, L.forkTipZ]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.009 * S, 0.008 * S, 0.006 * S], 14, 10, {
            profile: 'd_trim', aspect: 0.72, capEnds: true
        });
        animGroup.add(makeMesh(`fork_rib_${tag}`, ribGeo, matIron));
        ribGeo.dispose();

        const midCollar = makeMesh(`fork_collar_${tag}`, collarGeo, matBrass);
        midCollar.position.set(sx * (L.forkHalfW * 0.80), throatY + 0.098 * S, 0.036 * S);
        midCollar.rotation.z = -sx * 0.42;
        midCollar.rotation.x = 0.24;
        animGroup.add(midCollar);

        const tipClamp = markNamedPart(makeMesh(`fork_clamp_${tag}`, clampGeo, matBrass));
        tipClamp.position.set(sx * L.forkHalfW, L.forkTipY, L.forkTipZ);
        animGroup.add(tipClamp);

        const bolt = makeMesh(`fork_bolt_${tag}`, boltGeo, matIron);
        bolt.position.set(sx * (L.forkHalfW + 0.022 * S), L.forkTipY, L.forkTipZ);
        animGroup.add(bolt);

        const sightBead = makeMesh(`sight_bead_${tag}`, beadGeo, matGem, false);
        sightBead.position.set(sx * (L.forkHalfW - 0.010 * S), L.forkTipY + 0.024 * S, L.forkTipZ + 0.008 * S);
        animGroup.add(sightBead);
    }
    clampGeo.dispose();
    collarGeo.dispose();
    boltGeo.dispose();
    beadGeo.dispose();

    const pouchPivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', animGroup, [0, L.pouchY, L.pouchZ], {
        role: 'pouch_draw', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));

    const pouchCupGeo = makeCurvedPatch(0.088 * S, 0.056 * S, 0.011 * S, 24.0 / S, 4.0 / S, { segX: 12, segY: 8, oval: 0.35 });
    const pouchCup = markNamedPart(makeMesh('ammo_pouch_cup', pouchCupGeo, matLeather));
    pouchCup.rotation.y = Math.PI;
    pouchCup.position.set(0, 0, -0.010 * S);
    pouchPivot.add(pouchCup);
    pouchCupGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.058 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    const pouchSpine = makeMesh('pouch_spine_trim', spineGeo, matIron);
    pouchSpine.position.set(0, 0, -0.014 * S);
    pouchPivot.add(pouchSpine);
    spineGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.028 * S, 0.008 * S, 2, 2.4));
    const pullTab = makeMesh('pouch_pull_tab', tabGeo, matLeather);
    pullTab.position.set(0, -0.002 * S, -0.026 * S);
    pouchPivot.add(pullTab);
    tabGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.009 * S, 0.0032 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const eyelet = makeMesh(`pouch_eyelet_${sx > 0 ? 'l' : 'r'}`, eyeletGeo, matBrass);
        eyelet.rotation.y = Math.PI * 0.5;
        eyelet.position.set(sx * L.pouchHalfW, 0, 0.004 * S);
        pouchPivot.add(eyelet);
    }
    eyeletGeo.dispose();

    const ammoGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.021 * S, 1)), 0.10);
    const ammoMesh = markNamedPart(makeMesh('loaded_ammo_shot', ammoGeo, matAmmo));
    ammoMesh.position.set(0, 0, 0.012 * S);
    pouchPivot.add(ammoMesh);
    ammoGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bandUpperPts = [
            [sx * L.forkHalfW, L.forkTipY + 0.009 * S, L.forkTipZ - 0.004 * S],
            [sx * (L.forkHalfW * 0.72), L.forkTipY - 0.004 * S, (L.forkTipZ + L.pouchZ) * 0.5],
            [sx * (L.pouchHalfW * 0.96), L.pouchY + 0.006 * S, L.pouchZ + 0.006 * S]
        ];
        const bandUpperGeo = makeTaperedTube(bandUpperPts, [0.0085 * S, 0.0075 * S, 0.007 * S], 14, 8, {
            profile: 'strap', aspect: 0.36, capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`band_upper_${tag}`, bandUpperGeo, matRubber)));
        bandUpperGeo.dispose();

        const bandLowerPts = [
            [sx * L.forkHalfW, L.forkTipY - 0.009 * S, L.forkTipZ - 0.004 * S],
            [sx * (L.forkHalfW * 0.70), L.forkTipY - 0.024 * S, (L.forkTipZ + L.pouchZ) * 0.5],
            [sx * (L.pouchHalfW * 0.96), L.pouchY - 0.006 * S, L.pouchZ + 0.006 * S]
        ];
        const bandLowerGeo = makeTaperedTube(bandLowerPts, [0.0085 * S, 0.0075 * S, 0.007 * S], 14, 8, {
            profile: 'strap', aspect: 0.36, capEnds: true
        });
        animGroup.add(makeMesh(`band_lower_${tag}`, bandLowerGeo, matRubber));
        bandLowerGeo.dispose();
    }

    if (hasWristBrace) {
        const braceCollarGeo = makeLatheProfile([
            [0, -0.012 * S], [0.015 * S, -0.012 * S], [0.016 * S, 0], [0.015 * S, 0.012 * S], [0, 0.012 * S]
        ], 12, null, 35);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bracePts = [
                [sx * 0.014 * S, -0.048 * S, -0.012 * S],
                [sx * (L.braceHalfW * 0.72), -0.056 * S, -0.088 * S],
                [sx * L.braceHalfW, L.braceY, L.braceEndZ + 0.028 * S],
                [sx * (L.braceHalfW * 0.94), L.braceY + 0.022 * S, L.braceEndZ]
            ];
            const braceGeo = makeTaperedTube(bracePts, [0.0095 * S, 0.009 * S, 0.009 * S, 0.0085 * S], 16, 10, {
                profile: 'round', capEnds: true
            });
            animGroup.add(markNamedPart(makeMesh(`brace_arm_${tag}`, braceGeo, matIron)));
            braceGeo.dispose();

            const bCollar = makeMesh(`brace_collar_${tag}`, braceCollarGeo, matBrass);
            bCollar.rotation.x = Math.PI * 0.5;
            bCollar.position.set(sx * (L.braceHalfW * 0.72), -0.056 * S, -0.088 * S);
            animGroup.add(bCollar);
        }
        braceCollarGeo.dispose();

        const yokePts = [
            [-L.braceHalfW * 0.96, L.braceY + 0.018 * S, L.braceEndZ],
            [-L.braceHalfW * 0.72, L.braceY + 0.068 * S, L.braceEndZ - 0.010 * S],
            [0, L.braceY + 0.086 * S, L.braceEndZ - 0.014 * S],
            [L.braceHalfW * 0.72, L.braceY + 0.068 * S, L.braceEndZ - 0.010 * S],
            [L.braceHalfW * 0.96, L.braceY + 0.018 * S, L.braceEndZ]
        ];
        const yokeGeo = makeTaperedTube(yokePts, [0.014 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.014 * S], 16, 10, {
            profile: 'strap', aspect: 0.48, capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('brace_forearm_yoke', yokeGeo, matLeather)));
        yokeGeo.dispose();

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.018 * S, 0.036 * S, 0.007 * S, 2, 2.4));
        const padMesh = makeMesh('brace_top_pad', padGeo, matWood);
        padMesh.position.set(0, L.braceY + 0.092 * S, L.braceEndZ - 0.014 * S);
        animGroup.add(padMesh);
        padGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.054 * S, 0.006 * S, 2, 2.4));
        const ammoClip = makeMesh('brace_ammo_clip', clipGeo, matBrass);
        ammoClip.position.set(L.braceHalfW * 0.92, -0.044 * S, -0.125 * S);
        animGroup.add(ammoClip);
        clipGeo.dispose();

        const spareGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.013 * S, 1)), 0.10);
        for (const [idx, dz] of [-0.014 * S, 0.014 * S].entries()) {
            const shot = makeMesh(`brace_spare_shot_${idx + 1}`, spareGeo, matAmmo);
            shot.position.set(L.braceHalfW * 0.92 + 0.012 * S, -0.044 * S, -0.125 * S + dz);
            animGroup.add(shot);
        }
        spareGeo.dispose();
    }

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('slingshot_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('slingshot_tassel', [
            [0, 0, 0], [0.006 * S, -0.056 * S, -0.008 * S], [0.012 * S, -0.118 * S, -0.014 * S]
        ], [0.014 * S, 0.020 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.forkTipY, L.forkTipZ + 0.035 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_slingshot_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}