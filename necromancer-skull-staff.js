// Asset: necromancer_skull_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// Blueprint: Gnarled darkwood shaft -> spiral leather grip -> gothic iron rib-cradle -> vinyl-chibi skull -> curved bone horns + floating soul core & counter-rotating runic rings

export const meta = {
    id: 'necromancer_skull_staff',
    name: 'Necromancer Skull Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'staff', 'necromancer', 'skull', 'mage', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.74, min: 1.50, max: 1.98, step: 0.08 },
        crownSpan: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasRunicRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Soulreaper Archlich', values: { rarity: 'legendary', accentColor: '', staffLength: 1.74, crownSpan: 0.36, hasRunicRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crypt Acolyte Rod', values: { rarity: 'rare', accentColor: '', staffLength: 1.50, crownSpan: 0.28, hasRunicRings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Overlord Scepter', values: { rarity: 'legendary', accentColor: '', staffLength: 1.98, crownSpan: 0.46, hasRunicRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Soulfire', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.82, crownSpan: 0.38, hasRunicRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Horned Bone Scepter', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.66, crownSpan: 0.44, hasRunicRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dark_necromancer_mage', 'bone_phylactery_amulet', 'cursed_grimoire_tome', 'crypt_soul_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.50, 1.98, 1.74);
    const crownSpan = clamp(options.crownSpan, 0.28, 0.46, 0.36);
    const hasRunicRings = options.hasRunicRings !== undefined ? Boolean(options.hasRunicRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownSpan, hasRunicRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#4E3B31', bone: '#DED6C4', iron: '#434A54', trim: '#8C96A4', grip: '#3B2B22', cloth: '#2F4858', cavity: '#1B1E24', glow: '#00E5FF' },
        epic: { wood: '#3A2C3E', bone: '#D8D0DC', iron: '#323644', trim: '#846BA0', grip: '#2D2232', cloth: '#5E2B6B', cavity: '#181520', glow: '#B44CFF' },
        legendary: { wood: '#463226', bone: '#EAE0C8', iron: '#363B42', trim: '#C89B4B', grip: '#4A2E20', cloth: '#7A2438', cavity: '#1A1C20', glow: '#39FF88' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = staffLength * S;
    const collarY = totalLen * 0.27;
    const skullY = collarY + 0.145 * S;
    const coreY = skullY + 0.215 * S;

    const L = strictLayout({
        S,
        totalLen,
        gripLen: 0.24 * S,
        rGrip: 0.023 * S,
        rShaft: 0.021 * S,
        offhandY: -0.26 * S,
        buttY: -totalLen * 0.45,
        collarY,
        skullY,
        rSkull: 0.092 * S,
        hwCrown: crownSpan * 0.5 * S,
        coreY,
        rCore: 0.056 * S,
        rRing1: 0.132 * S,
        rRing2: 0.104 * S,
        tipY: coreY + 0.125 * S
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
    });
    const matBone = makeMat('mat_staff_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.60, metalness: 0.02, microKind: 'horn_bone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_staff_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_staff_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCavity = makeMat('mat_staff_cavity', 'stone_mineral', {
        color: pal.cavity, roughness: 0.88, metalness: 0.05
    });
    const matSoul = makeMat('mat_staff_soul', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.36 : 0.22,
        depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerMaterialEffect(matSoul, { pulseHz: 1.4, pulseAmpRange: [0.82, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_bone) matByName.mat_staff_bone.color.set(p.bone);
        if (matByName.mat_staff_iron) matByName.mat_staff_iron.color.set(p.iron);
        if (matByName.mat_staff_trim) matByName.mat_staff_trim.color.set(p.trim);
        if (matByName.mat_staff_grip) matByName.mat_staff_grip.color.set(p.grip);
        if (matByName.mat_staff_cloth) matByName.mat_staff_cloth.color.set(p.cloth);
        if (matByName.mat_staff_soul) {
            matByName.mat_staff_soul.color.set(g);
            setDayEmissive(matByName.mat_staff_soul, g, 0.42);
            setNightEmissive(matByName.mat_staff_soul, g, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.36 : 0.22;
            setDayEmissive(matByName.mat_staff_halo, g, 0.30);
            setNightEmissive(matByName.mat_staff_halo, g, 1.15);
        }
    });

    // 1. Ergonomic Wrapped Grip Centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matSoul }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Gnarled Lower Shaft, Offhand Band & Spiked Iron Butt Ferrule
    const lowerStartY = gripRes.pommelBottomY + 0.022 * S;
    const lowerSpan = lowerStartY - L.buttY;
    const lowerShaftGeo = makeTaperedTube([
        [0, lowerStartY, 0],
        [0.008 * S, lowerStartY - lowerSpan * 0.32, 0.006 * S],
        [-0.007 * S, lowerStartY - lowerSpan * 0.68, -0.005 * S],
        [0, L.buttY + 0.025 * S, 0]
    ], [L.rShaft * 1.04, L.rShaft * 0.96, L.rShaft * 0.88, L.rShaft * 0.82], 14, 10);
    animGroup.add(markNamedPart(makeMesh('staff_shaft_lower', lowerShaftGeo, matWood)));
    lowerShaftGeo.dispose();

    const offhandCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rShaft * 1.18, -0.022 * S], [L.rShaft * 1.38, -0.010 * S],
        [L.rShaft * 1.38, 0.010 * S], [L.rShaft * 1.18, 0.022 * S], [0, 0.022 * S]
    ], 12), 0.12);
    const offhandCollar = makeMesh('staff_offhand_collar', offhandCollarGeo, matIron);
    offhandCollar.position.set(0.005 * S, L.offhandY, 0.004 * S);
    animGroup.add(offhandCollar);
    offhandCollarGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.085 * S],
        [0.012 * S, -0.055 * S],
        [L.rShaft * 1.32, -0.010 * S],
        [L.rShaft * 1.48, 0.020 * S],
        [L.rShaft * 1.16, 0.058 * S],
        [L.rShaft * 1.05, 0.095 * S],
        [0, 0.095 * S]
    ], 12), 0.14);
    const ferruleMesh = markNamedPart(makeMesh('staff_butt_ferrule', ferruleGeo, matIron));
    ferruleMesh.position.set(0, L.buttY, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const buttFlangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, 0.048 * S], [0.046 * S, 0.018 * S], [0.036 * S, -0.036 * S], [0.010 * S, -0.052 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    for (let i = 0; i < 4; i++) {
        const fl = makeMesh(`staff_butt_flange_${i}`, buttFlangeGeo, matTrim);
        fl.position.set(0, L.buttY, 0);
        fl.rotation.y = (i * Math.PI) * 0.5;
        animGroup.add(fl);
    }
    buttFlangeGeo.dispose();

    // 3. Gnarled Upper Shaft & Organic Wood Knot
    const upperStartY = gripRes.topY - 0.022 * S;
    const upperSpan = L.collarY - upperStartY;
    const upperShaftGeo = makeTaperedTube([
        [0, upperStartY, 0],
        [-0.009 * S, upperStartY + upperSpan * 0.35, 0.007 * S],
        [0.009 * S, upperStartY + upperSpan * 0.72, -0.006 * S],
        [0, L.collarY + 0.028 * S, 0]
    ], [L.rShaft * 1.05, L.rShaft * 1.02, L.rShaft * 1.18, L.rShaft * 1.38], 14, 10);
    animGroup.add(markNamedPart(makeMesh('staff_shaft_upper', upperShaftGeo, matWood)));
    upperShaftGeo.dispose();

    const knotGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.1, scaleX: 1.05, scaleY: 1.35, scaleZ: 1.0, seed: 42 });
    const knotMesh = makeMesh('staff_wood_knot', knotGeo, matWood);
    knotMesh.position.set(0.008 * S, upperStartY + upperSpan * 0.72, -0.005 * S);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    // 4. Gothic Iron Rib-Cradle Collar & Front/Back Arcane Medallions
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.055 * S],
        [L.rShaft * 1.42, -0.055 * S],
        [L.rShaft * 1.85, -0.024 * S],
        [L.rShaft * 2.45, 0.014 * S],
        [L.rShaft * 2.85, 0.050 * S],
        [L.rShaft * 2.15, 0.072 * S],
        [0, 0.072 * S]
    ], 14), 0.14);
    const collarMesh = markNamedPart(makeMesh('staff_iron_collar', collarGeo, matIron));
    collarMesh.position.set(0, L.collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const guardWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.015 * S], [-0.042 * S, -0.048 * S], [0, -0.032 * S],
        [0.042 * S, -0.048 * S], [0.088 * S, -0.015 * S], [0.115 * S, 0.052 * S],
        [0.058 * S, 0.032 * S], [0, 0.062 * S], [-0.058 * S, 0.032 * S], [-0.115 * S, 0.052 * S]
    ], 0.058 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const guardWing = markNamedPart(makeMesh('staff_gothic_guard', guardWingGeo, matTrim));
    guardWing.position.set(0, L.collarY + 0.022 * S, 0);
    animGroup.add(guardWing);
    guardWingGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.084 * S, 0.014 * S, 2, 2.4));
    const collarBoss = makeMesh('staff_collar_boss', bossGeo, matIron);
    collarBoss.position.set(0, L.collarY + 0.018 * S, 0);
    animGroup.add(collarBoss);
    bossGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_staff_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.cavity;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.30;
            const py = cy + Math.sin(a) * h * 0.30;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('staff_sigil_front', collarBoss, sigilMat, [0.052 * S, 0.052 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('staff_sigil_back', collarBoss, sigilMat, [0.052 * S, 0.052 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 5. Asymmetric Skinned Necromancer Cloth Talisman Hanging from Collar
    const ringAnchorX = -0.095 * S;
    const ringAnchorY = L.collarY - 0.006 * S;
    const charmRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
    const charmRing = makeMesh('staff_tassel_ring', charmRingGeo, matTrim);
    charmRing.position.set(ringAnchorX, ringAnchorY, 0);
    charmRing.rotation.y = Math.PI * 0.5;
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [ringAnchorX, ringAnchorY - 0.012 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('staff_cloth_talisman', [
        [0, 0, 0], [-0.012 * S, -0.068 * S, 0.008 * S], [-0.020 * S, -0.148 * S, 0.014 * S]
    ], [0.016 * S, 0.025 * S, 0.010 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }
    const charmBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const charmBead = makeMesh('staff_talisman_bead', charmBeadGeo, matBone);
    charmBead.position.set(...tassel.tipLocalPos);
    tassel.tipBone.add(charmBead);
    charmBeadGeo.dispose();

    // 6. Sculpted Vinyl-Chibi Necromancer Skull & Iron Cradle Prongs
    const craniumGeo = makeSmoothBlob(L.rSkull, {
        wSeg: 16, hSeg: 12, amp: 0.045, freq: 2.2, scaleX: 0.96, scaleY: 1.05, scaleZ: 1.08, seed: 17
    });
    const cranium = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
    cranium.position.set(0, L.skullY + 0.018 * S, -0.004 * S);
    animGroup.add(cranium);
    craniumGeo.dispose();

    const browGeo = makeRoundedBox(L.rSkull * 1.56, 0.038 * S, 0.064 * S, 0.015 * S, 2, 2.5);
    const browMesh = makeMesh('skull_brow_ridge', browGeo, matBone);
    browMesh.position.set(0, L.skullY + 0.036 * S, L.rSkull * 0.72);
    browMesh.rotation.x = 0.14;
    animGroup.add(browMesh);
    browGeo.dispose();

    const maxillaGeo = makeRoundedBox(L.rSkull * 1.18, 0.068 * S, 0.072 * S, 0.018 * S, 2, 2.45);
    const maxilla = makeMesh('skull_maxilla', maxillaGeo, matBone);
    maxilla.position.set(0, L.skullY - 0.048 * S, L.rSkull * 0.66);
    animGroup.add(maxilla);
    maxillaGeo.dispose();

    const cheekGeo = makeRoundedBox(0.048 * S, 0.044 * S, 0.062 * S, 0.015 * S, 2, 2.4);
    const socketGeo = makeRoundedBox(0.042 * S, 0.040 * S, 0.032 * S, 0.014 * S, 2, 2.4);
    const eyeEmberGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`skull_cheek_${tag}`, cheekGeo, matBone);
        cheek.position.set(sx * L.rSkull * 0.62, L.skullY - 0.022 * S, L.rSkull * 0.62);
        cheek.rotation.y = sx * 0.34;
        animGroup.add(cheek);

        const socket = makeMesh(`skull_socket_${tag}`, socketGeo, matCavity);
        socket.position.set(sx * L.rSkull * 0.40, L.skullY + 0.004 * S, L.rSkull * 0.84);
        socket.rotation.y = sx * 0.22;
        animGroup.add(socket);

        const ember = makeMesh(`skull_eye_ember_${tag}`, eyeEmberGeo, matSoul, false);
        ember.position.set(sx * L.rSkull * 0.40, L.skullY + 0.004 * S, L.rSkull * 0.94);
        animGroup.add(ember);
    }
    cheekGeo.dispose();
    socketGeo.dispose();
    eyeEmberGeo.dispose();

    const nasalGeo = makeBeveledExtrude([
        [0, 0.018 * S], [-0.014 * S, -0.014 * S], [0.014 * S, -0.014 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 });
    const nasal = makeMesh('skull_nasal_cavity', nasalGeo, matCavity);
    nasal.position.set(0, L.skullY - 0.026 * S, L.rSkull * 0.97);
    animGroup.add(nasal);
    nasalGeo.dispose();

    const toothGeo = makeRoundedBox(0.018 * S, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    for (const [idx, tx] of [-0.032, -0.011, 0.011, 0.032].entries()) {
        const tooth = makeMesh(`skull_tooth_${idx}`, toothGeo, matBone);
        const zCurve = Math.abs(tx) > 0.02 ? -0.008 * S : 0;
        tooth.position.set(tx * S, L.skullY - 0.086 * S, L.rSkull * 0.92 + zCurve);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const jawClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSkull * 1.24, 0.036 * S, 0.095 * S, 0.012 * S, 2, 2.5));
    const jawClasp = makeMesh('skull_jaw_clasp', jawClaspGeo, matIron);
    jawClasp.position.set(0, L.skullY - 0.098 * S, L.rSkull * 0.36);
    animGroup.add(jawClasp);
    jawClaspGeo.dispose();

    // Back-of-Skull Iron Occipital Strap & Spine Fins (Back 3/4 + Top-Down Polish)
    const occStrapGeo = makeTaperedTube([
        [0, L.collarY + 0.045 * S, -0.046 * S],
        [0, L.skullY - 0.025 * S, -L.rSkull * 1.04],
        [0, L.skullY + 0.075 * S, -L.rSkull * 0.88],
        [0, L.skullY + 0.118 * S, -0.012 * S]
    ], [0.024 * S, 0.022 * S, 0.020 * S, 0.016 * S], 12, 8, { profile: 'strap', aspect: 0.45 });
    animGroup.add(markNamedPart(makeMesh('skull_occipital_strap', occStrapGeo, matIron)));
    occStrapGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.014 * S], [-0.034 * S, 0.004 * S], [-0.008 * S, 0.020 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    for (const [idx, fy] of [-0.030, 0.022, 0.072].entries()) {
        const fin = makeMesh(`skull_spine_fin_${idx}`, finGeo, matTrim);
        fin.position.set(0, L.skullY + fy * S, -L.rSkull * 1.02 + Math.abs(fy) * 0.12 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Iron Rib-Cage Cradle Prongs Hugging Skull Flanks
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const prongGeo = makeTaperedTube([
            [sx * 0.042 * S, L.collarY + 0.025 * S, 0.008 * S],
            [sx * (L.rSkull * 1.10), L.skullY - 0.045 * S, 0.016 * S],
            [sx * (L.rSkull * 1.06), L.skullY + 0.032 * S, -0.008 * S]
        ], [0.018 * S, 0.015 * S, 0.009 * S], 10, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`staff_cradle_prong_${tag}`, prongGeo, matIron));
        prongGeo.dispose();
    }

    // 7. Sweeping Curved Bone Horns Framing the Floating Soul Crystal
    const hornCuffGeo = new THREE.TorusGeometry(0.028 * S, 0.009 * S, 8, 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hornPts = [
            [sx * L.rSkull * 0.72, L.skullY + 0.048 * S, -0.006 * S],
            [sx * (L.hwCrown * 0.76), L.skullY + 0.095 * S, -0.022 * S],
            [sx * L.hwCrown, L.skullY + 0.195 * S, 0.004 * S],
            [sx * (L.hwCrown * 0.68), L.coreY + 0.088 * S, 0.024 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.030 * S, 0.025 * S, 0.017 * S, 0.006 * S], 14, 10);
        animGroup.add(markNamedPart(makeMesh(`skull_horn_${tag}`, hornGeo, matBone)));
        hornGeo.dispose();

        const cuff = makeMesh(`skull_horn_cuff_${tag}`, hornCuffGeo, matTrim);
        cuff.position.set(sx * L.rSkull * 0.84, L.skullY + 0.062 * S, -0.012 * S);
        cuff.rotation.y = Math.PI * 0.5;
        cuff.rotation.x = sx * 0.45;
        animGroup.add(cuff);
    }
    hornCuffGeo.dispose();

    // 8. Floating Necrotic Soul Crystal Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.4 }
    }));
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCoreGeo.scale(0.82, 1.48, 0.82);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo), 0.16);
    const corePair = makeVolumetricShellPair('staff_soul_core', coreGeo, matSoul, matHalo, {
        coreScale: 0.74, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    // 9. Optional Counter-Rotating Arcane Runic Rings (Structure Toggle)
    if (hasRunicRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.22] });
        const ring1Pts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Geo = makeTaperedTube(ring1Pts, 0.0085 * S, 24, 6, { closed: true, profile: 'd_trim' });
        const ring1Mesh = makeMesh('staff_runic_ring_outer', ring1Geo, matTrim);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3;
            const shard = makeMesh(`staff_ring_shard_${i}`, shardGeo, matSoul, false);
            shard.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            shard.userData.allowFloat = true;
            ring1Off.add(shard);
        }
        shardGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.34, 0, -0.26] });
        const ring2Pts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Geo = makeTaperedTube(ring2Pts, 0.0065 * S, 20, 6, { closed: true, profile: 'd_trim' });
        const ring2Mesh = makeMesh('staff_runic_ring_inner', ring2Geo, matIron);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();
    }

    // 10. Strongly-Bound Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}