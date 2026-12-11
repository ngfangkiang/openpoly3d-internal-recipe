// Asset: flail_grain_thresher | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed articulated harvest flail grain thresher with iron swivel yoke, chain links, and banded hardwood swingle.

export const meta = {
    id: 'flail_grain_thresher',
    name: 'Flail Grain Thresher',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'articulated_flail'],
    sceneTags: ['weapon', 'tool', 'flail', 'thresher', 'farm', 'medieval', 'harvest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'harvest_oak', options: ['harvest_oak', 'forged_iron', 'gilded_festival'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.40, step: 0.08 },
        beaterLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.70, step: 0.06 },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Oak Thresher',
            values: { finish: 'harvest_oak', accentColor: '', staffLength: 1.18, beaterLength: 0.56, hasIronBands: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Rustic Hand Flail',
            values: { finish: 'harvest_oak', accentColor: '', staffLength: 0.96, beaterLength: 0.42, hasIronBands: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Festival Grand Thresher',
            values: { finish: 'gilded_festival', accentColor: '', staffLength: 1.40, beaterLength: 0.70, hasIronBands: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Hearth-Ember Night Flail',
            values: { finish: 'forged_iron', accentColor: '#FF9E2C', staffLength: 1.22, beaterLength: 0.58, hasIronBands: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Timber Swingle',
            values: { finish: 'forged_iron', accentColor: '#D4A24C', staffLength: 1.04, beaterLength: 0.68, hasIronBands: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['harvest_wheat_sickle', 'wooden_winnowing_basket', 'iron_pitchfork_tool', 'farmhouse_grain_sack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['harvest_oak', 'forged_iron', 'gilded_festival'], 'harvest_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 0.96, 1.40, 1.18);
    const beaterLength = clamp(options.beaterLength, 0.42, 0.70, 0.56);
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, staffLength, beaterLength, hasIronBands, nightMode, scale: S });

    const rarityMap = { harvest_oak: 'uncommon', forged_iron: 'rare', gilded_festival: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare' });

    const PALETTES = {
        harvest_oak: {
            wood: '#9C6B3F', beaterWood: '#7A4E29', leather: '#5A3A22',
            iron: '#3E454F', brass: '#D4A24C', cord: '#C93B4B', glow: '#FF9E2C'
        },
        forged_iron: {
            wood: '#6E4726', beaterWood: '#52341D', leather: '#3F2A1D',
            iron: '#323842', brass: '#B68A45', cord: '#3B6E5C', glow: '#FF7A26'
        },
        gilded_festival: {
            wood: '#AD7A47', beaterWood: '#8A582C', leather: '#663B24',
            iron: '#4A5260', brass: '#E2B456', cord: '#C93B4B', glow: '#FFD15C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.harvest_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        staffLen: staffLength * S,
        staffBotY: -0.34 * S,
        staffTopY: (staffLength - 0.34) * S,
        rStaff: 0.023 * S,
        rStaffTop: 0.031 * S,
        rGrip: 0.026 * S,
        offhandY: 0.28 * S,
        yokeHalfX: 0.036 * S,
        hingeY: (staffLength - 0.34) * S + 0.088 * S,
        swingRad: 0.56,
        chainLen: 0.145 * S,
        beaterLen: beaterLength * S,
        rBeaterNeck: 0.027 * S,
        rBeaterMax: 0.056 * S,
        hasIronBands
    });

    const matWood = makeMat('mat_flail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matBeaterWood = makeMat('mat_flail_beater_wood', 'wood_natural', {
        color: pal.beaterWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_flail_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_flail_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_flail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCord = makeMat('mat_flail_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAmber = makeMat('mat_flail_amber', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.harvest_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flail_wood) matByName.mat_flail_wood.color.set(p.wood);
        if (matByName.mat_flail_beater_wood) matByName.mat_flail_beater_wood.color.set(p.beaterWood);
        if (matByName.mat_flail_leather) matByName.mat_flail_leather.color.set(p.leather);
        if (matByName.mat_flail_iron) matByName.mat_flail_iron.color.set(p.iron);
        if (matByName.mat_flail_brass) matByName.mat_flail_brass.color.set(p.brass);
        if (matByName.mat_flail_cord) matByName.mat_flail_cord.color.set(p.cord);
        if (matByName.mat_flail_amber) {
            matByName.mat_flail_amber.color.set(g);
            setDayEmissive(matByName.mat_flail_amber, g, 0.24);
            setNightEmissive(matByName.mat_flail_amber, g, 1.45);
        }
    });

    // 1. Turned hardwood main staff
    const staffGeo = makeLatheProfile([
        [0, L.staffBotY],
        [L.rStaff * 0.92, L.staffBotY],
        [L.rStaff * 1.05, L.staffBotY + 0.08 * S],
        [L.rGrip, -0.10 * S],
        [L.rGrip * 1.04, 0.0],
        [L.rGrip, 0.10 * S],
        [L.rStaff * 0.96, 0.16 * S],
        [L.rGrip * 1.02, L.offhandY],
        [L.rStaff * 0.98, L.offhandY + 0.12 * S],
        [L.rStaff * 1.06, L.staffTopY - 0.14 * S],
        [L.rStaffTop, L.staffTopY - 0.02 * S],
        [0, L.staffTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flail_wooden_staff', staffGeo, matWood)));
    staffGeo.dispose();

    // 2. Primary grip wrap at [0,0,0] + brass bolsters
    const gripWrapGeo = wrapRibbonOnSurface(() => L.rGrip + 0.002 * S, -0.105 * S, 0.105 * S, {
        turns: 5.5, samples: 64, thickness: 0.005 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('flail_primary_grip_wrap', gripWrapGeo, matLeather)));
    gripWrapGeo.dispose();

    const makeRingGeo = (rIn, rOut, h) => makeLatheProfile([
        [0, -h * 0.5], [rIn, -h * 0.5], [rOut, -h * 0.34], [rOut * 1.04, 0],
        [rOut, h * 0.34], [rIn, h * 0.5], [0, h * 0.5]
    ], 16);

    const bolsterGeo = bakeConvexEdgeHighlight(makeRingGeo(L.rStaff * 0.85, L.rGrip + 0.010 * S, 0.028 * S), 0.12);
    for (const [idx, yPos] of [-0.118 * S, 0.118 * S].entries()) {
        const b = makeMesh(`grip_bolster_${idx}`, bolsterGeo, matBrass);
        b.position.set(0, yPos, 0);
        animGroup.add(b);
    }
    bolsterGeo.dispose();

    // 3. Secondary offhand grip wrap + iron keeper rings
    const offWrapGeo = wrapRibbonOnSurface(() => L.rGrip + 0.001 * S, L.offhandY - 0.085 * S, L.offhandY + 0.085 * S, {
        turns: 4.5, samples: 52, thickness: 0.0045 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('flail_offhand_grip_wrap', offWrapGeo, matLeather)));
    offWrapGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRingGeo(L.rStaff * 0.85, L.rGrip + 0.008 * S, 0.022 * S), 0.10);
    for (const [idx, yPos] of [L.offhandY - 0.096 * S, L.offhandY + 0.096 * S].entries()) {
        const k = makeMesh(`offhand_keeper_${idx}`, keeperGeo, matIron);
        k.position.set(0, yPos, 0);
        animGroup.add(k);
    }
    keeperGeo.dispose();

    // 4. Mid-staff riveted reinforcement sleeve
    const midCollarY = (L.offhandY + L.staffTopY) * 0.54;
    const midSleeveGeo = bakeConvexEdgeHighlight(makeRingGeo(L.rStaff * 0.88, L.rStaff + 0.009 * S, 0.072 * S), 0.12);
    const midSleeve = markNamedPart(makeMesh('flail_mid_sleeve', midSleeveGeo, matIron));
    midSleeve.position.set(0, midCollarY, 0);
    animGroup.add(midSleeve);
    midSleeveGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rDist = L.rStaff + 0.0085 * S;
        const rv = makeMesh(`mid_sleeve_rivet_${i}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(ang) * rDist, midCollarY, Math.sin(ang) * rDist);
        animGroup.add(rv);
    }

    // 5. Pommel iron butt-ferrule, bronze end-cap, lanyard ring & skinned harvest tassel
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.095 * S], [0.018 * S, -0.092 * S], [0.036 * S, -0.068 * S],
        [0.042 * S, -0.040 * S], [0.032 * S, -0.012 * S], [L.rStaff + 0.006 * S, 0.045 * S],
        [0, 0.045 * S]
    ], 16), 0.14);
    const pommelMesh = markNamedPart(makeMesh('flail_pommel_ferrule', pommelGeo, matIron));
    pommelMesh.position.set(0, L.staffBotY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const buttCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.024 * S, -0.018 * S], [0.034 * S, 0.0],
        [0.028 * S, 0.016 * S], [0, 0.018 * S]
    ], 16), 0.14);
    const buttCap = makeMesh('flail_pommel_cap', buttCapGeo, matBrass);
    buttCap.position.set(0, L.staffBotY - 0.088 * S, 0);
    animGroup.add(buttCap);
    buttCapGeo.dispose();

    const lanyardRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const lanyardRing = makeMesh('flail_pommel_ring', lanyardRingGeo, matBrass);
    lanyardRing.position.set(0, L.staffBotY - 0.114 * S, 0);
    animGroup.add(lanyardRing);
    lanyardRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.staffBotY - 0.122 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('flail_harvest_tassel', [
        [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.140 * S, -0.015 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 6. Top forged iron swivel socket, twin yoke cheeks, hinge cross-pin & harvest guild medallion
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.085 * S], [L.rStaffTop + 0.006 * S, -0.085 * S], [L.rStaffTop + 0.012 * S, -0.035 * S],
        [L.rStaffTop + 0.022 * S, 0.015 * S], [L.rStaffTop + 0.018 * S, 0.042 * S], [0, 0.042 * S]
    ], 16), 0.14);
    const topSocket = markNamedPart(makeMesh('flail_swivel_socket', socketGeo, matIron));
    topSocket.position.set(0, L.staffTopY, 0);
    animGroup.add(topSocket);
    socketGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.030 * S, -0.018 * S], [0.030 * S, -0.018 * S],
        [0.026 * S, 0.056 * S], [0.014 * S, 0.082 * S],
        [-0.014 * S, 0.082 * S], [-0.026 * S, 0.056 * S]
    ], 0.018 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`flail_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron));
        cheek.position.set(sx * L.yokeHalfX, L.staffTopY + 0.026 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const pinHalfLen = L.yokeHalfX + 0.022 * S;
    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -pinHalfLen], [0.011 * S, -pinHalfLen], [0.011 * S, pinHalfLen], [0, pinHalfLen]
    ], 12), 0.12);
    const hingePin = markNamedPart(makeMesh('flail_hinge_pin', pinGeo, matBrass));
    hingePin.position.set(0, L.hingeY, 0);
    hingePin.rotation.z = -Math.PI * 0.5;
    animGroup.add(hingePin);
    pinGeo.dispose();

    const nutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.028 * S, 0.006 * S, 2, 2.4), 0.14);
    for (const sx of [-1, 1]) {
        const nut = makeMesh(`flail_pin_nut_${sx > 0 ? 'l' : 'r'}`, nutGeo, matBrass);
        nut.position.set(sx * (L.yokeHalfX + 0.016 * S), L.hingeY, 0);
        animGroup.add(nut);
    }
    nutGeo.dispose();

    // Front (+Z) harvest guild medallion boss + back (-Z) brass hearth bezel & core_pivot amber gem
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.038 * S, 0.006 * S],
        [0.032 * S, 0.016 * S], [0, 0.016 * S]
    ], 16), 0.14);
    const frontBoss = markNamedPart(makeMesh('flail_collar_medallion_boss', bossGeo, matBrass));
    frontBoss.position.set(0, L.staffTopY - 0.012 * S, L.rStaffTop + 0.016 * S);
    frontBoss.rotation.x = Math.PI * 0.5;
    animGroup.add(frontBoss);
    bossGeo.dispose();

    const crestMat = makeCanvasDecal('mat_flail_harvest_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        for (const ky of [0.30, 0.44, 0.58]) {
            for (const s of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.ellipse(w * (0.5 + s * 0.14), h * ky, w * 0.10, h * 0.045, s * -0.55, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true });
    mountSurfaceDecal('flail_harvest_medallion_decal', frontBoss, crestMat, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.056 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.12);
    const coreBezel = makeMesh('flail_hearth_bezel', coreBezelGeo, matBrass);
    coreBezel.position.set(0, L.staffTopY - 0.012 * S, -(L.rStaffTop + 0.014 * S));
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.staffTopY - 0.012 * S, -(L.rStaffTop + 0.026 * S)], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const amberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('flail_hearth_amber_core', amberGeo, matAmber, false));
    amberGeo.dispose();

    // 7. Articulated swingle hinge pivot -> preview offset -> forged chain links -> heavy hardwood beater
    const swinglePivot = markNamedPart(mountPivotAtLocal('swingle_pivot', animGroup, [0, L.hingeY, 0], {
        role: 'flail_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-125, 125], z: [-65, 65] }
    }));
    const swingleOffset = makeOffsetGroup(swinglePivot, 'swingle_offset', { rot: [L.swingRad, 0, 0] });

    const swivelEyeGeo = new THREE.TorusGeometry(0.022 * S, 0.0075 * S, 8, 16);
    const swivelEye = markNamedPart(makeMesh('flail_swivel_eye', swivelEyeGeo, matIron));
    swivelEye.position.set(0, 0.016 * S, 0);
    swivelEye.rotation.y = Math.PI * 0.5;
    swingleOffset.add(swivelEye);
    swivelEyeGeo.dispose();

    const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, -0.020 * S, -0.011 * S], [0, -0.020 * S, 0.011 * S],
        [0, 0.020 * S, 0.011 * S], [0, 0.020 * S, -0.011 * S]
    ], 0.0072 * S, 20, 8, { closed: true, profile: 'round' }), 0.12);
    for (let i = 0; i < 3; i++) {
        const lk = makeMesh(`flail_chain_link_${i + 1}`, linkGeo, matIron);
        lk.position.set(0, 0.044 * S + i * 0.032 * S, 0);
        lk.rotation.y = (i % 2) * Math.PI * 0.5;
        swingleOffset.add(lk);
    }
    linkGeo.dispose();

    const stapleGeo = new THREE.TorusGeometry(0.020 * S, 0.007 * S, 8, 14);
    const beaterStaple = makeMesh('flail_beater_staple', stapleGeo, matBrass);
    beaterStaple.position.set(0, L.chainLen - 0.008 * S, 0);
    beaterStaple.rotation.y = Math.PI * 0.5;
    swingleOffset.add(beaterStaple);
    stapleGeo.dispose();

    const beaterCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBeaterNeck + 0.008 * S, 0.008 * S],
        [L.rBeaterNeck + 0.011 * S, 0.048 * S], [L.rBeaterNeck + 0.006 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 16), 0.14);
    const beaterCap = markNamedPart(makeMesh('flail_beater_collar', beaterCapGeo, matIron));
    beaterCap.position.set(0, L.chainLen, 0);
    swingleOffset.add(beaterCap);
    beaterCapGeo.dispose();

    const beaterGeo = makeLatheProfile([
        [0, 0.03 * S],
        [L.rBeaterNeck, 0.03 * S],
        [L.rBeaterNeck * 1.18, L.beaterLen * 0.22],
        [L.rBeaterMax * 0.90, L.beaterLen * 0.52],
        [L.rBeaterMax, L.beaterLen * 0.78],
        [L.rBeaterMax * 0.94, L.beaterLen * 0.94],
        [L.rBeaterMax * 0.68, L.beaterLen],
        [0, L.beaterLen]
    ], 12);
    const beaterMesh = markNamedPart(makeMesh('flail_wooden_swingle', beaterGeo, matBeaterWood));
    beaterMesh.position.set(0, L.chainLen, 0);
    swingleOffset.add(beaterMesh);
    beaterGeo.dispose();

    if (L.hasIronBands) {
        const bandSpecs = [
            { yFrac: 0.30, r: L.rBeaterMax * 0.76, h: 0.038 * S },
            { yFrac: 0.60, r: L.rBeaterMax * 0.99, h: 0.044 * S },
            { yFrac: 0.84, r: L.rBeaterMax * 1.03, h: 0.042 * S }
        ];
        for (const [bIdx, bs] of bandSpecs.entries()) {
            const bandGeo = bakeConvexEdgeHighlight(makeRingGeo(bs.r * 0.78, bs.r + 0.008 * S, bs.h), 0.14);
            const band = markNamedPart(makeMesh(`flail_iron_band_${bIdx + 1}`, bandGeo, matIron));
            band.position.set(0, L.chainLen + L.beaterLen * bs.yFrac, 0);
            swingleOffset.add(band);
            bandGeo.dispose();

            const studCount = 4;
            for (let sIdx = 0; sIdx < studCount; sIdx++) {
                const ang = (sIdx / studCount) * Math.PI * 2 + bIdx * (Math.PI * 0.25);
                const stud = makeMesh(`flail_band_stud_${bIdx + 1}_${sIdx + 1}`, rivetGeo, matBrass);
                stud.position.set(
                    Math.cos(ang) * (bs.r + 0.008 * S),
                    L.chainLen + L.beaterLen * bs.yFrac,
                    Math.sin(ang) * (bs.r + 0.008 * S)
                );
                swingleOffset.add(stud);
            }
        }

        const shoeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [L.rBeaterMax * 0.96, -0.018 * S],
            [L.rBeaterMax * 0.88, 0.012 * S], [L.rBeaterMax * 0.52, 0.032 * S],
            [0, 0.038 * S]
        ], 14), 0.16);
        const shoe = markNamedPart(makeMesh('flail_beater_end_shoe', shoeGeo, matBrass));
        shoe.position.set(0, L.chainLen + L.beaterLen - 0.012 * S, 0);
        swingleOffset.add(shoe);
        shoeGeo.dispose();
    } else {
        for (const [rIdx, yFrac] of [0.36, 0.76].entries()) {
            const rBand = (rIdx === 0 ? L.rBeaterMax * 0.82 : L.rBeaterMax * 1.01) + 0.006 * S;
            const leatherBandGeo = makeRingGeo(rBand * 0.78, rBand, 0.046 * S);
            const leatherBand = makeMesh(`flail_rawhide_band_${rIdx + 1}`, leatherBandGeo, matLeather);
            leatherBand.position.set(0, L.chainLen + L.beaterLen * yFrac, 0);
            swingleOffset.add(leatherBand);
            leatherBandGeo.dispose();
        }
        const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S], [L.rBeaterMax * 0.56, -0.010 * S],
            [L.rBeaterMax * 0.44, 0.014 * S], [0, 0.018 * S]
        ], 12), 0.12);
        const plug = makeMesh('flail_beater_wood_plug', plugGeo, matBrass);
        plug.position.set(0, L.chainLen + L.beaterLen - 0.004 * S, 0);
        swingleOffset.add(plug);
        plugGeo.dispose();
    }
    rivetGeo.dispose();

    // 8. Standard hardware sockets & analytical colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', swingleOffset, [0, L.chainLen + L.beaterLen + 0.025 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_flail_staff', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(swingleOffset, { name: 'col_flail_beater', type: 'capsule', axis: 'y', parentNode: swingleOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}