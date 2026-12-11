// Asset: force_push_staff | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Two-handed vinyl_chibi kinetic repulsor staff with sculpted prongs, counter-rotating gyro rings, volumetric force core, and skinned pommel tassel.
// Rig: handheld_showcase (grip-center [0,0,0], tip +Y, core_pivot + ring_1/2_pivot + tassel_pivot -> tassel_1..3_bone).

export const meta = {
    id: 'force_push_staff',
    name: 'Force Push Staff',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'kinetic_emitter'],
    sceneTags: ['weapon', 'staff', 'arcane_staff', 'force_push', 'mage', 'kinetic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.45, max: 1.95, step: 0.05 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        emitterStyle: { type: 'select', group: 'structure', default: 'dual_gyro', options: ['standard', 'dual_gyro', 'aegis_fork'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Kinetic Archmage Staff',
            values: { rarity: 'legendary', accentColor: '', staffLength: 1.72, crownWidth: 0.36, emitterStyle: 'dual_gyro', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Impulse Wand',
            values: { rarity: 'rare', accentColor: '', staffLength: 1.45, crownWidth: 0.28, emitterStyle: 'standard', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Repulsor Greatstaff',
            values: { rarity: 'legendary', accentColor: '', staffLength: 1.95, crownWidth: 0.46, emitterStyle: 'dual_gyro', nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Overcharged Pulse Mode',
            values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.76, crownWidth: 0.38, emitterStyle: 'dual_gyro', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Aegis Tuning-Fork Staff',
            values: { rarity: 'epic', accentColor: '#FF9E2C', staffLength: 1.65, crownWidth: 0.42, emitterStyle: 'aegis_fork', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arcane_kinetic_mage', 'kinetic_shockwave_vfx', 'aegis_focus_tome', 'repulsor_orb_projectile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.45, 1.95, 1.72);
    const crownWidth = clamp(options.crownWidth, 0.28, 0.46, 0.36);
    const emitterStyle = pick(options.emitterStyle, ['standard', 'dual_gyro', 'aegis_fork'], 'dual_gyro');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownWidth, emitterStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4726', brass: '#96A4B4', steel: '#C8D4E0', iron: '#343B46', grip: '#4A3222', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { wood: '#4D3248', brass: '#B68A4C', steel: '#B8C4D8', iron: '#2A2D3A', grip: '#3A2838', tassel: '#8E44AD', glow: '#A371F7' },
        legendary: { wood: '#7A4E2A', brass: '#D4A24C', steel: '#DCE4EC', iron: '#303640', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = staffLength * S;
    const lowerLen = totalLen * 0.40;
    const upperShaftLen = totalLen * 0.30;
    const crownH = totalLen * 0.30;

    const L = strictLayout({
        S,
        totalLen,
        lowerLen,
        upperShaftLen,
        crownH,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        rShaft: 0.023 * S,
        offhandY: -0.26 * S,
        pommelY: -lowerLen + 0.06 * S,
        buttTipY: -lowerLen,
        capY: upperShaftLen - 0.05 * S,
        capW: 0.092 * S,
        capH: 0.145 * S,
        capD: 0.118 * S,
        yokeY: upperShaftLen + 0.03 * S,
        crownW: crownWidth * S,
        crownThickX: 0.064 * S,
        crownCenterY: upperShaftLen + 0.03 * S + crownH * 0.56,
        tipY: upperShaftLen + 0.03 * S + crownH + 0.04 * S,
        rCore: clamp(crownWidth * 0.175, 0.046, 0.078, 0.062) * S,
        rRing1: crownWidth * 0.31 * S,
        rRing2: crownWidth * 0.24 * S,
        hasDualGyro: emitterStyle === 'dual_gyro',
        hasAegisFork: emitterStyle === 'aegis_fork'
    });

    const matWood = makeMat('mat_staff_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matBrass = makeMat('mat_staff_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_staff_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_staff_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_staff_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_staff_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_staff_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_staff_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.34 : 0.20,
        depthWrite: false, transparentLayer: 'outer',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.90 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_wood) matByName.mat_staff_wood.color.set(p.wood);
        if (matByName.mat_staff_brass) matByName.mat_staff_brass.color.set(p.brass);
        if (matByName.mat_staff_steel) matByName.mat_staff_steel.color.set(p.steel);
        if (matByName.mat_staff_tassel) matByName.mat_staff_tassel.color.set(p.tassel);
        if (matByName.mat_staff_core) {
            matByName.mat_staff_core.color.set(g);
            setDayEmissive(matByName.mat_staff_core, g, 0.45);
            setNightEmissive(matByName.mat_staff_core, g, 1.55);
        }
        if (matByName.mat_staff_halo) {
            matByName.mat_staff_halo.color.set(g);
            matByName.mat_staff_halo.opacity = applied.nightMode ? 0.34 : 0.20;
            setDayEmissive(matByName.mat_staff_halo, g, 0.25);
            setNightEmissive(matByName.mat_staff_halo, g, 0.90);
        }
    });

    // 1. Primary Ergonomic Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'staff_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Tapered Wooden Shaft (upper & lower spans)
    const lowerShaftGeo = makeLatheProfile([
        [0, L.pommelY + 0.02 * S],
        [L.rShaft * 0.92, L.pommelY + 0.02 * S],
        [L.rShaft * 1.05, L.offhandY - 0.09 * S],
        [L.rShaft * 0.98, L.offhandY],
        [L.rShaft * 1.04, L.offhandY + 0.09 * S],
        [L.rShaft * 0.96, gripRes.pommelBottomY + 0.03 * S],
        [0, gripRes.pommelBottomY + 0.03 * S]
    ], 14);
    const lowerShaft = markNamedPart(makeMesh('staff_lower_shaft', lowerShaftGeo, matWood));
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const upperShaftGeo = makeLatheProfile([
        [0, gripRes.topY - 0.02 * S],
        [L.rShaft * 0.98, gripRes.topY - 0.02 * S],
        [L.rShaft * 1.12, gripRes.topY + 0.09 * S],
        [L.rShaft * 1.06, L.capY - L.capH * 0.55],
        [L.rShaft * 1.38, L.capY - L.capH * 0.30],
        [0, L.capY - L.capH * 0.30]
    ], 14);
    const upperShaft = markNamedPart(makeMesh('staff_upper_shaft', upperShaftGeo, matWood));
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    // 3. Secondary Offhand Leather Wrap & Stepped Brass Collars
    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.02, L.offhandY - 0.075 * S, L.offhandY + 0.075 * S, {
        turns: 4.5, width: 0.018 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('staff_offhand_wrap', offhandWrapGeo, matGrip)));
    offhandWrapGeo.dispose();

    const collarPositions = [
        { name: 'collar_offhand_bot', y: L.offhandY - 0.088 * S, r: L.rShaft * 1.34, h: 0.028 * S },
        { name: 'collar_offhand_top', y: L.offhandY + 0.088 * S, r: L.rShaft * 1.34, h: 0.028 * S },
        { name: 'collar_upper_mid', y: gripRes.topY + 0.105 * S, r: L.rShaft * 1.42, h: 0.036 * S }
    ];
    for (const c of collarPositions) {
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -c.h * 0.5], [c.r * 0.85, -c.h * 0.5], [c.r, -c.h * 0.25],
            [c.r * 1.06, 0], [c.r, c.h * 0.25], [c.r * 0.85, c.h * 0.5], [0, c.h * 0.5]
        ], 14), 0.12);
        const cMesh = makeMesh(c.name, cGeo, matBrass);
        cMesh.position.set(0, c.y, 0);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // 4. Heavy Counterweight Butt Pommel & Stabilizer Fins
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttTipY],
        [0.016 * S, L.buttTipY + 0.014 * S],
        [0.044 * S, L.pommelY - 0.016 * S],
        [0.048 * S, L.pommelY + 0.010 * S],
        [0.034 * S, L.pommelY + 0.036 * S],
        [0, L.pommelY + 0.042 * S]
    ], 14), 0.14);
    const pommelMesh = markNamedPart(makeMesh('staff_counterweight_pommel', pommelGeo, matBrass));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelFinPts = [
        [0.018 * S, 0.045 * S], [0.056 * S, 0.012 * S],
        [0.042 * S, -0.042 * S], [0.012 * S, -0.052 * S]
    ];
    for (const sz of [-1, 1]) {
        const pts = sz > 0 ? pommelFinPts : pommelFinPts.map(([u, v]) => [-u, v]);
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
        const finMesh = makeMesh(`pommel_stabilizer_fin_${sz > 0 ? 'f' : 'b'}`, finGeo, matIron);
        finMesh.position.set(0, L.pommelY + 0.008 * S, 0);
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    // Skinned Pommel Tassel (<= 0.15m)
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('staff_pommel_ring', ringGeo, matSteel);
    pommelRing.position.set(0, L.buttTipY - 0.008 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    if (roleProfile.enableTasselOrPlume) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.buttTipY - 0.015 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_pommel_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.009 * S], [0.012 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.024 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 5. Kinetic Capacitor Neck Housing, Recessed Impulse Vents & Rune Gauge Decal
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016 * S, { segments: 2, smoothness: 2.5, taper: 1.18 }), 0.12);
    const capHousing = markNamedPart(makeMesh('staff_capacitor_housing', capGeo, matIron));
    capHousing.position.set(0, L.capY, 0);
    animGroup.add(capHousing);
    capGeo.dispose();

    for (const sz of [-1, 1]) {
        const ventGeo = makeRecessedPanel(L.capW * 0.62, L.capH * 0.56, 0.022 * S, 0.011 * S, 0.010 * S, 0.004 * S, { face: sz > 0 ? '+z' : '-z' });
        const vent = makeMesh(`capacitor_vent_${sz > 0 ? 'f' : 'b'}`, ventGeo, matBrass);
        vent.position.set(0, L.capY, sz * (L.capD * 0.50 + 0.006 * S));
        animGroup.add(vent);
        ventGeo.dispose();

        const glowBarGeo = makeRoundedBox(L.capW * 0.34, L.capH * 0.34, 0.010 * S, 0.004 * S, 2, 2.4);
        const glowBar = makeMesh(`capacitor_pulse_cell_${sz > 0 ? 'f' : 'b'}`, glowBarGeo, matCore, false);
        glowBar.position.set(0, L.capY, sz * (L.capD * 0.50 + 0.011 * S));
        animGroup.add(glowBar);
        glowBarGeo.dispose();
    }

    const runeDecalMat = makeCanvasDecal('mat_staff_rune_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.14, cy + Math.sin(ang) * h * 0.14);
            ctx2d.lineTo(cx + Math.cos(ang + 0.22) * w * 0.36, cy + Math.sin(ang + 0.22) * h * 0.36);
            ctx2d.lineTo(cx + Math.cos(ang - 0.22) * w * 0.36, cy + Math.sin(ang - 0.22) * h * 0.36);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.28, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true });

    mountSurfaceDecal('capacitor_rune_dial_l', capHousing, runeDecalMat, [0.072 * S, 0.072 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('capacitor_rune_dial_r', capHousing, runeDecalMat, [0.072 * S, 0.072 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Asymmetric Pressure Gauge Pod on +Z upper capacitor shoulder
    const podBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.012 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]
    ], 12), 0.12);
    const podBezel = markNamedPart(makeMesh('capacitor_pressure_pod', podBezelGeo, matSteel));
    podBezel.rotation.z = -Math.PI * 0.5;
    podBezel.position.set(L.capW * 0.44, L.capY + L.capH * 0.34, L.capD * 0.30);
    animGroup.add(podBezel);
    podBezelGeo.dispose();

    // 6. Sculpted Oversized Force Push Emitter Crown (Primary Swept Prongs)
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.18, 0.072 * S, L.crownW * 0.54, 0.018 * S, { segments: 2, smoothness: 2.5, taper: 1.24 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('staff_crown_yoke', yokeGeo, matBrass));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const hw = L.crownW * 0.5;
    const ch = L.crownH;
    const prongPts = L.hasAegisFork ? [
        [hw * 0.24, 0.0], [hw * 0.78, ch * 0.12], [hw * 1.06, ch * 0.44],
        [hw * 0.96, ch * 0.88], [hw * 0.54, ch * 1.02], [hw * 0.44, ch * 0.92],
        [hw * 0.72, ch * 0.72], [hw * 0.74, ch * 0.38], [hw * 0.42, ch * 0.16], [hw * 0.18, ch * 0.08]
    ] : [
        [hw * 0.24, 0.0], [hw * 0.74, ch * 0.14], [hw * 1.02, ch * 0.48],
        [hw * 0.86, ch * 0.84], [hw * 0.38, ch * 0.98], [hw * 0.32, ch * 0.88],
        [hw * 0.64, ch * 0.72], [hw * 0.72, ch * 0.44], [hw * 0.44, ch * 0.18], [hw * 0.18, ch * 0.08]
    ];

    const innerTangPts = [
        [hw * 0.32, ch * 0.06], [hw * 0.76, ch * 0.24], [hw * 0.88, ch * 0.54],
        [hw * 0.72, ch * 0.78], [hw * 0.60, ch * 0.72], [hw * 0.70, ch * 0.48], [hw * 0.48, ch * 0.20]
    ];

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const pPts = sz > 0 ? prongPts : prongPts.map(([u, v]) => [-u, v]);
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pPts, L.crownThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
        const prongMesh = markNamedPart(makeMesh(`crown_emitter_prong_${tag}`, prongGeo, matBrass));
        prongMesh.position.set(0, L.yokeY + 0.012 * S, 0);
        animGroup.add(prongMesh);
        prongGeo.dispose();

        const tPts = sz > 0 ? innerTangPts : innerTangPts.map(([u, v]) => [-u, v]);
        const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tPts, L.crownThickX * 0.64, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
        const tangMesh = makeMesh(`crown_inner_tang_${tag}`, tangGeo, matIron);
        tangMesh.position.set(0, L.yokeY + 0.012 * S, 0);
        animGroup.add(tangMesh);
        tangGeo.dispose();

        // Inner kinetic repulsor lens facing the core
        const lensGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.030 * S, 0.010 * S], [0.022 * S, 0.022 * S], [0, 0.026 * S]
        ], 12), 0.12);
        const lensHolder = makeMesh(`crown_focus_lens_${tag}`, lensGeo, matSteel);
        lensHolder.rotation.x = sz > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        lensHolder.position.set(0, L.crownCenterY, sz * (hw * 0.72));
        animGroup.add(lensHolder);
        lensGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownThickX * 1.18, 0.034 * S, 0.068 * S, 0.008 * S, 2, 2.4), 0.12);
        const clampMesh = makeMesh(`crown_prong_clamp_${tag}`, clampGeo, matSteel);
        clampMesh.position.set(0, L.yokeY + ch * 0.48, sz * (hw * 0.88));
        animGroup.add(clampMesh);
        clampGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`crown_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.crownThickX * 0.58), L.yokeY + ch * 0.48, sz * (hw * 0.88));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Asymmetric Harmonic Focus Fin on upper -Z prong
    const harmFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.78, ch * 0.74], [-hw * 1.18, ch * 0.90], [-hw * 0.92, ch * 1.04], [-hw * 0.58, ch * 0.88]
    ], L.crownThickX * 0.48, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const harmFin = markNamedPart(makeMesh('crown_harmonic_fin', harmFinGeo, matSteel));
    harmFin.position.set(0, L.yokeY + 0.012 * S, 0);
    animGroup.add(harmFin);
    harmFinGeo.dispose();

    // Twin structural stabilizer struts bridging capacitor housing to crown yoke
    for (const sz of [-1, 1]) {
        makeStrutBetween(`crown_brace_${sz > 0 ? 'f' : 'b'}`,
            [0, L.capY + L.capH * 0.36, sz * (L.capD * 0.40)],
            [0, L.yokeY + ch * 0.18, sz * (hw * 0.62)],
            [0.013 * S, 0.010 * S], matSteel, { embed: 0.015 * S, parent: animGroup }
        );
    }

    // 7. Volumetric Force Push Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)), 0.16);
    const coreVol = makeVolumetricShellPair('force_core_vol', coreGeo, matCore, matHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    coreVol.coreMesh.userData.allowFloat = true;
    coreVol.haloMesh.userData.allowFloat = true;
    corePivot.add(coreVol.group);
    coreGeo.dispose();

    // 8. Counter-Rotating Kinetic Gyro Emitter Rings (structure knob: emitterStyle)
    if (L.hasDualGyro || L.hasAegisFork) {
        const ring1Pts = [];
        const seg1 = 16;
        for (let i = 0; i <= seg1; i++) {
            const a = (i / seg1) * Math.PI * 2;
            ring1Pts.push([Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1]);
        }
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 34, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.22] });
        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring1Pts, 0.011 * S, 24, 8, { closed: true, profile: 'rect', aspect: 0.65 }), 0.14);
        const ring1Mesh = makeMesh('gyro_ring_outer', ring1Geo, matBrass);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const node1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.026 * S, 0.005 * S, 2, 2.4), 0.12);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const nMesh = makeMesh(`gyro_outer_node_${i}`, node1Geo, matSteel);
            nMesh.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            nMesh.userData.allowFloat = true;
            ring1Offset.add(nMesh);
        }
        node1Geo.dispose();
    }

    if (L.hasDualGyro) {
        const ring2Pts = [];
        const seg2 = 16;
        for (let i = 0; i <= seg2; i++) {
            const a = (i / seg2) * Math.PI * 2;
            ring2Pts.push([Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2]);
        }
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.crownCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            idleMotion: { spinRpm: -28, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.34, 0.24, -0.26] });
        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(ring2Pts, 0.009 * S, 22, 8, { closed: true, profile: 'rect', aspect: 0.70 }), 0.14);
        const ring2Mesh = makeMesh('gyro_ring_inner', ring2Geo, matSteel);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();
    }

    // Extra side tuning-fork stabilizers for 'aegis_fork' silhouette
    if (L.hasAegisFork) {
        for (const sx of [-1, 1]) {
            const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0.018 * S, 0], [0.064 * S, ch * 0.22], [0.056 * S, ch * 0.66], [0.024 * S, ch * 0.72], [0.032 * S, ch * 0.28]
            ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
            const forkMesh = makeMesh(`aegis_side_tine_${sx > 0 ? 'l' : 'r'}`, forkGeo, matSteel);
            forkMesh.rotation.y = sx > 0 ? 0 : Math.PI;
            forkMesh.position.set(sx * (L.crownThickX * 0.42), L.yokeY + 0.02 * S, 0);
            animGroup.add(forkMesh);
            forkGeo.dispose();
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([lowerShaft, upperShaft, capHousing], { name: 'col_staff_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_staff_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownCenterY, 0],
        halfExtents: [L.crownThickX * 0.85, L.crownH * 0.54, L.crownW * 0.56],
        layer: 'equipment'
    });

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