// Asset: morphing_charge_blade_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Morphing Charge Blade Shield: articulated split-wing axe-shield with phial core, rear straps & skinned tassel.

export const meta = {
    id: 'morphing_charge_blade_shield',
    name: 'Morphing Charge Blade Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'morphing_axe_mode', 'energy_core', 'phial_charge'],
    sceneTags: ['weapon', 'shield', 'charge_blade', 'morphing', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.04 },
        morphOpen: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 1.0, step: 0.05 },
        hasPhialPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Guard Mode', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.88, morphOpen: 0.12, hasPhialPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Vanguard Buckler', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.72, morphOpen: 0.0, hasPhialPods: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossus Charge Aegis', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.04, morphOpen: 0.35, hasPhialPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Axe Mode', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.92, morphOpen: 0.85, hasPhialPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Full Cleaver Split', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.82, morphOpen: 1.0, hasPhialPods: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['charge_blade_sword', 'golden_aegis_greatsword', 'paladin_aegis_armor', 'arcane_phial_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeFaceted, makeSkinnedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.72, 1.04, 0.88);
    const morphOpen = clamp(options.morphOpen, 0.0, 1.0, 0.12);
    const hasPhialPods = options.hasPhialPods !== undefined ? Boolean(options.hasPhialPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, morphOpen, hasPhialPods, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { plate: '#3A5878', blade: '#C4D0DC', trim: '#9AA6B5', core: '#2E3440', leather: '#543824', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { plate: '#4B3A6B', blade: '#BCC8DC', trim: '#C99B52', core: '#232732', leather: '#3F2A36', cloth: '#8B4FD6', glow: '#A371F7' },
        legendary: { plate: '#2F4D76', blade: '#DCE4EC', trim: '#D4A24C', core: '#2C313A', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hTotal = shieldHeight * S;
    const L = strictLayout({
        S,
        hTotal,
        halfH: hTotal * 0.5,
        coreW: 0.24 * S,
        coreD: 0.056 * S,
        plateZ: 0.088 * S,
        wingW: 0.23 * S,
        wingH: hTotal * 0.74,
        wingD: 0.044 * S,
        hingeX: 0.095 * S,
        hingeY: 0.04 * S,
        morphSlideX: 0.075 * S * morphOpen,
        morphRotRad: 0.34 * morphOpen,
        gripLen: 0.22 * S,
        rGrip: 0.022 * S,
        rCore: 0.046 * S,
        rGear: 0.052 * S,
        rRivet: 0.011 * S,
        rPod: 0.026 * S,
        topApexY: hTotal * 0.52,
        botApexY: -hTotal * 0.48
    });

    const matPlate = makeMat('mat_shd_plate', 'primary_surface', { color: pal.plate, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matBlade = makeMat('mat_shd_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_shd_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_shd_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false });
    const matEmissive = makeMat('mat_shd_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_plate) matByName.mat_shd_plate.color.set(p.plate);
        if (matByName.mat_shd_blade) matByName.mat_shd_blade.color.set(p.blade);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_emissive) {
            matByName.mat_shd_emissive.color.set(g);
            setDayEmissive(matByName.mat_shd_emissive, g, 0.38);
            setNightEmissive(matByName.mat_shd_emissive, g, 1.45);
        }
    });

    // 1. Central Structural Spine Chassis (Layer 1: Dark Iron Core)
    const spinePts = [
        [0, L.topApexY],
        [L.coreW * 0.48, L.halfH * 0.66],
        [L.coreW * 0.56, L.halfH * 0.16],
        [L.coreW * 0.42, -L.halfH * 0.42],
        [0, L.botApexY],
        [-L.coreW * 0.42, -L.halfH * 0.42],
        [-L.coreW * 0.56, L.halfH * 0.16],
        [-L.coreW * 0.48, L.halfH * 0.66]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.coreD, 0.011 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('shield_inner_chassis', spineGeo, matCore));
    spineMesh.position.set(0, 0, L.plateZ);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Recessed Sword-Docking Channel on +Z front of spine
    const slotGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.coreW * 0.52, L.hTotal * 0.66, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S, { face: '+z' }), 0.10);
    const slotMesh = markNamedPart(makeMesh('shield_docking_channel', slotGeo, matTrim));
    slotMesh.position.set(0, 0.01 * S, L.plateZ + L.coreD * 0.5 + 0.006 * S);
    animGroup.add(slotMesh);
    slotGeo.dispose();

    // Horizontal Slide Guide Rails (bridging central spine to morphing wings with zero gap)
    const railSpan = (L.hingeX + L.morphSlideX + 0.055 * S) * 2;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.5));
    for (const [idx, ry] of [L.hingeY + 0.12 * S, L.hingeY - 0.14 * S].entries()) {
        const rail = makeMesh(`shield_slide_rail_${idx}`, railGeo, matCore);
        rail.position.set(0, ry, L.plateZ - 0.004 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // Top Crown Crest & Bottom Axe-Pommel Spike
    const crownPts = [
        [0, 0.115 * S], [0.068 * S, 0.042 * S], [0.092 * S, -0.025 * S],
        [0.044 * S, -0.042 * S], [0, -0.018 * S], [-0.044 * S, -0.042 * S],
        [-0.092 * S, -0.025 * S], [-0.068 * S, 0.042 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.coreD * 1.15, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const crownMesh = markNamedPart(makeMesh('shield_top_crest', crownGeo, matTrim));
    crownMesh.position.set(0, L.topApexY - 0.015 * S, L.plateZ + 0.008 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const finPts = [[0, -0.11 * S], [0.055 * S, 0.015 * S], [0.032 * S, 0.055 * S], [-0.032 * S, 0.055 * S], [-0.055 * S, 0.015 * S]];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, L.coreD * 0.92, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const finMesh = markNamedPart(makeMesh('shield_bottom_fin', finGeo, matBlade));
    finMesh.position.set(0, L.botApexY + 0.012 * S, L.plateZ + 0.004 * S);
    animGroup.add(finMesh);
    finGeo.dispose();

    // 2. Central Phial Energy Core & Heraldic Medallion Boss
    const bossProfile = [
        [0, 0], [L.rCore * 1.65, 0], [L.rCore * 1.65, 0.014 * S],
        [L.rCore * 1.42, 0.028 * S], [L.rCore * 1.12, 0.028 * S], [0, 0.028 * S]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 20), 0.12);
    const bossMesh = markNamedPart(makeMesh('shield_core_bezel', bossGeo, matTrim));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.hingeY, L.plateZ + L.coreD * 0.5 + 0.016 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.018 * S, 0.008 * S, 2, 2.4));
    const medallionPlate = markNamedPart(makeMesh('shield_emblem_plate', medallionGeo, matPlate));
    medallionPlate.position.set(0, L.hingeY - 0.165 * S, L.plateZ + L.coreD * 0.5 + 0.014 * S);
    animGroup.add(medallionPlate);
    medallionGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_shd_emblem_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.34 });
    mountSurfaceDecal('shield_front_emblem', medallionPlate, emblemMat, [0.092 * S, 0.092 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hingeY, L.plateZ + L.coreD * 0.5 + 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.86, 0)));
    const gemMesh = makeMesh('shield_core_crystal', gemGeo, matEmissive, false);
    gemMesh.scale.set(1.0, 1.15, 0.68);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rCore * 1.06, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const domeMesh = makeMesh('shield_core_lens', domeGeo, matGlass, false);
    domeMesh.rotation.x = Math.PI * 0.5;
    domeMesh.position.set(0, 0, -0.008 * S);
    corePivot.add(domeMesh);
    domeGeo.dispose();

    // 4 Charge Phial Bars flanking the central spine
    const phialGeo = makeRoundedBox(0.018 * S, 0.046 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    for (const sy of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const phial = makeMesh(`shield_phial_${sy > 0 ? 'u' : 'd'}_${sx > 0 ? 'l' : 'r'}`, phialGeo, matEmissive, false);
            phial.position.set(sx * 0.056 * S, L.hingeY + sy * 0.195 * S + (sy > 0 ? 0.02 * S : -0.05 * S), L.plateZ + L.coreD * 0.5 + 0.012 * S);
            animGroup.add(phial);
        }
    }
    phialGeo.dispose();

    // 3. Articulated Morphing Left & Right Axe-Shield Wings
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.74, 0.45), 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }), 0.14);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * L.hingeX, L.hingeY, L.plateZ + 0.008 * S], {
            role: 'morph_wing', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-35, 5] } : { z: [-5, 35] },
            defaultOpenRatio: morphOpen
        }));
        const wingHost = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [0, 0, -sgn * L.morphRotRad],
            pos: [sgn * L.morphSlideX, 0, 0]
        });

        // Hinge gear knuckle bridging wing to central slide rails
        const gear = makeMesh(`wing_${side}_gear`, cogGeo, matTrim);
        gear.position.set(-sgn * 0.012 * S, 0, -0.012 * S);
        wingHost.add(gear);

        // Main Sculpted Shield Wing Armor Plate
        const wPts = [
            [0, L.wingH * 0.46],
            [sgn * L.wingW * 0.78, L.wingH * 0.38],
            [sgn * L.wingW * 0.96, L.wingH * 0.06],
            [sgn * L.wingW * 0.72, -L.wingH * 0.34],
            [sgn * L.wingW * 0.18, -L.wingH * 0.52],
            [0, -L.wingH * 0.46]
        ];
        if (sgn < 0) wPts.reverse();
        const wingPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wPts, L.wingD, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.15);
        const wingPlate = markNamedPart(makeMesh(`shield_wing_${side}_plate`, wingPlateGeo, matPlate));
        wingHost.add(wingPlate);
        wingPlateGeo.dispose();

        // Outer Faceted Axe-Blade Edge (deploys outward in morph mode)
        const bladePts = [
            [sgn * L.wingW * 0.72, L.wingH * 0.44],
            [sgn * (L.wingW + 0.072 * S), L.wingH * 0.24],
            [sgn * (L.wingW + 0.088 * S), -L.wingH * 0.06],
            [sgn * (L.wingW + 0.042 * S), -L.wingH * 0.38],
            [sgn * L.wingW * 0.62, -L.wingH * 0.34],
            [sgn * L.wingW * 0.84, L.wingH * 0.06]
        ];
        if (sgn < 0) bladePts.reverse();
        const axeEdgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.wingD * 0.58, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.18);
        const axeEdge = markNamedPart(makeMesh(`shield_wing_${side}_blade`, axeEdgeGeo, matBlade));
        axeEdge.position.set(0, 0, 0.004 * S);
        wingHost.add(axeEdge);
        axeEdgeGeo.dispose();

        // Raised Brass Trim Rib & Glowing Conduit Strip
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.72, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.5));
        const ribUpper = makeMesh(`wing_${side}_trim_rib_u`, ribGeo, matTrim);
        ribUpper.position.set(sgn * L.wingW * 0.44, L.wingH * 0.18, L.wingD * 0.5 + 0.006 * S);
        ribUpper.rotation.z = -sgn * 0.16;
        wingHost.add(ribUpper);

        const ribLower = makeMesh(`wing_${side}_trim_rib_d`, ribGeo, matTrim);
        ribLower.position.set(sgn * L.wingW * 0.38, -L.wingH * 0.18, L.wingD * 0.5 + 0.006 * S);
        ribLower.rotation.z = sgn * 0.24;
        wingHost.add(ribLower);
        ribGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const conduitGeo = makeRoundedBox(L.wingW * 0.48, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.4);
            const conduit = makeMesh(`wing_${side}_energy_strip`, conduitGeo, matEmissive, false);
            conduit.position.set(sgn * L.wingW * 0.46, 0, L.wingD * 0.5 + 0.005 * S);
            wingHost.add(conduit);
            conduitGeo.dispose();
        }

        // Oversized Chunky Vinyl Rivets on Front & Back of Wings
        for (const [rIdx, [rx, ry]] of [[0.24, 0.32], [0.68, 0.24], [0.60, -0.22]].entries()) {
            const riv = makeMesh(`wing_${side}_rivet_${rIdx}`, rivetGeo, matTrim);
            riv.position.set(sgn * L.wingW * rx, L.wingH * ry, L.wingD * 0.5 + 0.006 * S);
            wingHost.add(riv);
        }

        // Optional Structure Knob: Side Phial Booster Pods (adds/removes meshes)
        if (hasPhialPods) {
            const podPts = [
                [0, -0.055 * S], [L.rPod * 0.72, -0.055 * S], [L.rPod, -0.032 * S],
                [L.rPod, 0.032 * S], [L.rPod * 0.72, 0.055 * S], [0, 0.055 * S]
            ];
            const podGeo = bakeConvexEdgeHighlight(makeLatheProfile(podPts, 14), 0.12);
            const podHousing = markNamedPart(makeMesh(`wing_${side}_phial_pod`, podGeo, matCore));
            podHousing.position.set(sgn * L.wingW * 0.34, L.wingH * 0.44, 0.014 * S);
            podHousing.rotation.z = -sgn * 0.28;
            wingHost.add(podHousing);
            podGeo.dispose();

            const cellGeo = makeRoundedBox(L.rPod * 1.15, 0.048 * S, L.rPod * 1.15, 0.008 * S, 2, 2.4);
            const cell = makeMesh(`wing_${side}_phial_glow`, cellGeo, matEmissive, false);
            cell.position.set(sgn * L.wingW * 0.34, L.wingH * 0.44, 0.022 * S);
            cell.rotation.z = -sgn * 0.28;
            wingHost.add(cell);
            cellGeo.dispose();
        }
    }

    // 4. Rich Rear (-Z) Ergonomics: Grip Bar at [0,0,0], Arm Pad, Straps & Gearbox
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_grip_handle'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Mechanical Brackets connecting the [0,0,0] grip bar cleanly into the -Z spine
    const backPlateZ = L.plateZ - L.coreD * 0.5;
    makeStrutBetween('shield_grip_bracket_top', [0, gripRes.topY - 0.012 * S, 0], [0, gripRes.topY + 0.025 * S, backPlateZ + 0.018 * S], 0.015 * S, matCore, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween('shield_grip_bracket_bot', [0, gripRes.pommelBottomY + 0.024 * S, 0], [0, gripRes.pommelBottomY - 0.018 * S, backPlateZ + 0.018 * S], 0.015 * S, matCore, { embed: 0.012 * S, parent: animGroup });

    // Rear Bolted Gearbox Housing & Interlocking Drive Gear (Back 3/4 focal detail)
    const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 0.78, 0.16 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const gearbox = markNamedPart(makeMesh('shield_rear_gearbox', gearboxGeo, matCore));
    gearbox.position.set(0, L.hingeY + 0.16 * S, backPlateZ - 0.012 * S);
    animGroup.add(gearbox);
    gearboxGeo.dispose();

    const rearGear = makeMesh('shield_rear_drive_gear', cogGeo, matTrim);
    rearGear.position.set(0, L.hingeY + 0.16 * S, backPlateZ - 0.030 * S);
    animGroup.add(rearGear);
    cogGeo.dispose();

    // Quilted Leather Forearm Cushion Pad on -Z
    const padGeo = makeRoundedBox(0.155 * S, 0.24 * S, 0.030 * S, 0.012 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('shield_arm_cushion', padGeo, matLeather));
    armPad.position.set(0, -0.14 * S, backPlateZ - 0.012 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    // Twin Curved Forearm Leather Straps + Brass Buckles on -Z
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const [sIdx, sy] of [-0.085 * S, -0.205 * S].entries()) {
        const strapPts = [
            [-0.072 * S, sy, backPlateZ + 0.006 * S],
            [-0.068 * S, sy, backPlateZ - 0.058 * S],
            [0, sy, backPlateZ - 0.088 * S],
            [0.068 * S, sy, backPlateZ - 0.058 * S],
            [0.072 * S, sy, backPlateZ + 0.006 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        const strapMesh = markNamedPart(makeMesh(`shield_arm_strap_${sIdx}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${sIdx}`, buckleGeo, matTrim);
        buckle.position.set(0.058 * S, sy, backPlateZ - 0.066 * S);
        buckle.rotation.y = -0.65;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Asymmetric Rear Seal Rivet Accent
    const rearSeal = makeMesh('shield_rear_asymmetry_seal', rivetGeo, matEmissive, false);
    rearSeal.scale.set(1.6, 1.6, 0.9);
    rearSeal.position.set(0.062 * S, L.hingeY + 0.195 * S, backPlateZ - 0.028 * S);
    animGroup.add(rearSeal);
    rivetGeo.dispose();

    // 5. Skinned Bottom Banner Tassel (<= 0.15m hang)
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const tailRing = makeMesh('shield_tassel_ring', ringGeo, matTrim);
    tailRing.position.set(0, L.botApexY - 0.028 * S, L.plateZ + 0.004 * S);
    animGroup.add(tailRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.botApexY - 0.036 * S, L.plateZ + 0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_charge_tassel', [
        [0, 0, 0], [0.008 * S, -0.068 * S, -0.008 * S], [0.014 * S, -0.140 * S, -0.014 * S]
    ], [0.018 * S, 0.026 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 6. Standard Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('grip_offhand', animGroup, [0, -0.145 * S, backPlateZ - 0.068 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.topApexY + 0.095 * S, L.plateZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_shield_body', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}