// Asset: steel_spear | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'steel_spear',
    name: 'Steel Spear',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'polearm_thrust', 'energy_core'],
    sceneTags: ['weapon', 'spear', 'polearm', 'steel', 'knight', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.28, min: 1.04, max: 1.52, step: 0.06 },
        bladeLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.58, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'winged_tassel', options: ['winged_tassel', 'winged_only', 'tassel_only', 'minimal'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Steel Spear',
            values: { rarity: 'rare', accentColor: '', shaftLength: 1.28, bladeLength: 0.46, attachmentStyle: 'winged_tassel', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Javelin Spear',
            values: { rarity: 'common', accentColor: '', shaftLength: 1.04, bladeLength: 0.34, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Imperial Pike Lance',
            values: { rarity: 'epic', accentColor: '', shaftLength: 1.52, bladeLength: 0.58, attachmentStyle: 'winged_tassel', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Sentinel Spear',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 1.34, bladeLength: 0.50, attachmentStyle: 'tassel_only', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Boar-Hunt Winged Spear',
            values: { rarity: 'common', accentColor: '#FF9E2C', shaftLength: 1.22, bladeLength: 0.42, attachmentStyle: 'winged_only', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['aegis_kite_shield', 'steel_halberd', 'knight_tower_shield', 'iron_javelin_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildHeroBlade, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeDiamondBlade,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 1.04, 1.52, 1.28);
    const bladeLength = clamp(options.bladeLength, 0.34, 0.58, 0.46);
    const attachmentStyle = pick(options.attachmentStyle, ['winged_tassel', 'winged_only', 'tassel_only', 'minimal'], 'winged_tassel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, bladeLength, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#B8C4D0', trim: '#8A96A6', iron: '#3A414A', wood: '#8B5E38', leather: '#523420', tassel: '#C93B4B', glow: '#FF9E2C' },
        rare: { blade: '#CBD6E2', trim: '#D4A24C', iron: '#323842', wood: '#7C4F2B', leather: '#4A2E1C', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#DCE4EE', trim: '#E0B054', iron: '#2A2F3A', wood: '#5C3A21', leather: '#3A2318', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasWingedLugs = attachmentStyle === 'winged_tassel' || attachmentStyle === 'winged_only';
    const hasBannerTassel = attachmentStyle === 'winged_tassel' || attachmentStyle === 'tassel_only';

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        shaftBotY: -shaftLength * 0.56 * S,
        shaftTopY: shaftLength * 0.44 * S,
        rShaft: 0.022 * S,
        rGrip: 0.025 * S,
        rSocket: 0.032 * S,
        rButt: 0.028 * S,
        gripHalfH: 0.135 * S,
        offhandY: -0.36 * S,
        offhandHalfH: 0.105 * S,
        socketH: 0.165 * S,
        ricassoH: 0.095 * S,
        ricassoThickX: 0.056 * S,
        ricassoW: 0.092 * S,
        wingSpan: 0.25 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.084 * S,
        bladeWShoulder: 0.148 * S,
        bladeThickX: 0.044 * S,
        buttSpikeLen: 0.125 * S
    });

    const matBlade = makeMat('mat_spear_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matTrim = makeMat('mat_spear_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_spear_iron', 'metal_hardware', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_spear_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_spear_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_spear_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_spear_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spear_blade) matByName.mat_spear_blade.color.set(p.blade);
        if (matByName.mat_spear_trim) matByName.mat_spear_trim.color.set(p.trim);
        if (matByName.mat_spear_iron) matByName.mat_spear_iron.color.set(p.iron);
        if (matByName.mat_spear_wood) matByName.mat_spear_wood.color.set(p.wood);
        if (matByName.mat_spear_leather) matByName.mat_spear_leather.color.set(p.leather);
        if (matByName.mat_spear_tassel) matByName.mat_spear_tassel.color.set(p.tassel);
        if (matByName.mat_spear_gem) {
            matByName.mat_spear_gem.color.set(g);
            setDayEmissive(matByName.mat_spear_gem, g, 0.30);
            setNightEmissive(matByName.mat_spear_gem, g, 1.45);
        }
    });

    // 1. Sculpted Ash-Wood Shaft with subtle entasis swell at grips
    const shaftGeo = makeLatheProfile([
        [0, L.shaftBotY],
        [L.rShaft * 0.92, L.shaftBotY],
        [L.rShaft * 0.96, L.offhandY - L.offhandHalfH],
        [L.rShaft * 1.04, L.offhandY],
        [L.rShaft * 0.98, L.offhandY + L.offhandHalfH],
        [L.rShaft * 1.02, -L.gripHalfH],
        [L.rShaft * 1.08, 0],
        [L.rShaft * 1.02, L.gripHalfH],
        [L.rShaft * 0.98, L.shaftTopY - 0.12 * S],
        [L.rShaft * 1.08, L.shaftTopY],
        [0, L.shaftTopY]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('spear_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Dual Leather Spiral Grips + Flanged Steel Grip Collars (Primary at y=0, Offhand at L.offhandY)
    const mainWrapGeo = wrapRibbonOnSurface(L.rGrip, -L.gripHalfH + 0.012 * S, L.gripHalfH - 0.012 * S, {
        turns: 7, samples: 44, thickness: 0.008 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'strap'
    });
    const mainWrap = markNamedPart(makeMesh('grip_wrap_main', mainWrapGeo, matLeather));
    animGroup.add(mainWrap);
    mainWrapGeo.dispose();

    const offWrapGeo = wrapRibbonOnSurface(L.rGrip * 0.97, L.offhandY - L.offhandHalfH + 0.01 * S, L.offhandY + L.offhandHalfH - 0.01 * S, {
        turns: 5, samples: 36, thickness: 0.008 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'strap'
    });
    const offWrap = markNamedPart(makeMesh('grip_wrap_offhand', offWrapGeo, matLeather));
    animGroup.add(offWrap);
    offWrapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rGrip * 1.08, -0.018 * S],
        [L.rGrip * 1.32, -0.008 * S],
        [L.rGrip * 1.32, 0.008 * S],
        [L.rGrip * 1.08, 0.018 * S],
        [0, 0.018 * S]
    ], 12);
    const collarYs = [
        ['grip_collar_top', L.gripHalfH],
        ['grip_collar_bot', -L.gripHalfH],
        ['offhand_collar_top', L.offhandY + L.offhandHalfH],
        ['offhand_collar_bot', L.offhandY - L.offhandHalfH]
    ];
    for (const [cName, cy] of collarYs) {
        const cm = makeMesh(cName, collarGeo, matTrim);
        cm.position.set(0, cy, 0);
        animGroup.add(cm);
    }
    collarGeo.dispose();

    // 3. Forged Steel Butt-Spike / Counterweight (Sauroter)
    const buttFerruleGeo = makeLatheProfile([
        [0, -0.095 * S],
        [L.rButt * 1.18, -0.095 * S],
        [L.rButt * 1.32, -0.072 * S],
        [L.rButt * 1.08, -0.048 * S],
        [L.rButt * 1.02, 0.018 * S],
        [L.rShaft * 1.10, 0.032 * S],
        [0, 0.032 * S]
    ], 12);
    const buttFerrule = markNamedPart(makeMesh('butt_ferrule', buttFerruleGeo, matIron));
    buttFerrule.position.set(0, L.shaftBotY, 0);
    animGroup.add(buttFerrule);
    buttFerruleGeo.dispose();

    const buttPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rButt * 2.35, 0.042 * S, L.rButt * 2.35, 0.010 * S, 2, 2.4), 0.12);
    const buttPommel = markNamedPart(makeMesh('butt_pommel', buttPommelGeo, matTrim));
    buttPommel.position.set(0, L.shaftBotY - 0.102 * S, 0);
    animGroup.add(buttPommel);
    buttPommelGeo.dispose();

    const buttSpikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.buttSpikeLen, 0.042 * S, 0.046 * S, 0.032 * S, 0.35), 0.14);
    const buttSpike = markNamedPart(makeMesh('butt_spike', buttSpikeGeo, matBlade));
    buttSpike.rotation.z = Math.PI;
    buttSpike.position.set(0, L.shaftBotY - 0.108 * S, 0);
    animGroup.add(buttSpike);
    buttSpikeGeo.dispose();

    // 4. Heavy Forged Socket Sleeve, Reinforcing Langet Straps & Rivets
    const socketBaseY = L.shaftTopY - 0.045 * S;
    const socketGeo = makeLatheProfile([
        [0, 0],
        [L.rSocket * 0.92, 0],
        [L.rSocket * 1.18, 0.022 * S],
        [L.rSocket * 1.02, 0.055 * S],
        [L.rSocket * 1.12, 0.115 * S],
        [L.rSocket * 1.38, 0.145 * S],
        [L.rSocket * 1.24, L.socketH],
        [0, L.socketH]
    ], 12);
    const socketMesh = markNamedPart(makeMesh('socket_sleeve', socketGeo, matIron));
    socketMesh.position.set(0, socketBaseY, 0);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    const neckRingGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rSocket * 1.36, -0.016 * S],
        [L.rSocket * 1.54, 0],
        [L.rSocket * 1.36, 0.016 * S],
        [0, 0.016 * S]
    ], 12);
    const neckRing = markNamedPart(makeMesh('socket_neck_ring', neckRingGeo, matTrim));
    neckRing.position.set(0, socketBaseY + L.socketH - 0.012 * S, 0);
    animGroup.add(neckRing);
    neckRingGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.22 * S, 0.024 * S, 0.004 * S, 2, 2.4), 0.10);
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`langet_strap_${tag}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaft + 0.003 * S), socketBaseY - 0.095 * S, 0);
        animGroup.add(langet);

        for (let i = 0; i < 3; i++) {
            const riv = makeMesh(`langet_rivet_${tag}_${i}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.rShaft + 0.010 * S), socketBaseY - 0.032 * S - i * 0.064 * S, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 5. Sculpted Ricasso Housing, Heraldic Crest Decal & Energy Core (core_pivot)
    const ricassoY = socketBaseY + L.socketH + L.ricassoH * 0.36;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoW, 0.012 * S, 2, 2.5), 0.14);
    const ricasso = markNamedPart(makeMesh('ricasso_housing', ricassoGeo, matIron));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_spear_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.52, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('ricasso_crest_decal', ricasso, crestMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`spear_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.ricassoThickX * 0.50), ricassoY + 0.018 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, ricassoY + 0.018 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    corePivot.add(makeMesh('spear_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 6. Optional Winged Boar-Spear Cross-Lugs (Structure Knob)
    if (hasWingedLugs) {
        const hw = L.wingSpan * 0.5;
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw, 0.024 * S],
            [-hw * 0.65, -0.018 * S],
            [0, -0.030 * S],
            [hw * 0.65, -0.018 * S],
            [hw, 0.024 * S],
            [hw * 0.86, 0.052 * S],
            [hw * 0.34, 0.026 * S],
            [0, 0.042 * S],
            [-hw * 0.34, 0.026 * S],
            [-hw * 0.86, 0.052 * S]
        ], L.ricassoThickX * 0.86, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
        const wingMesh = markNamedPart(makeMesh('spear_winged_lugs', wingGeo, matTrim));
        wingMesh.position.set(0, ricassoY - 0.012 * S, 0);
        animGroup.add(wingMesh);
        wingGeo.dispose();

        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX * 0.68, 0.038 * S, 0.034 * S, 0.009 * S, 2, 2.4), 0.12);
        for (const sz of [-1, 1]) {
            const cap = makeMesh(`wing_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matIron);
            cap.position.set(0, ricassoY + 0.022 * S, sz * (hw - 0.010 * S));
            animGroup.add(cap);
            for (const sx of [-1, 1]) {
                const wr = makeMesh(`wing_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
                wr.position.set(sx * (L.ricassoThickX * 0.44), ricassoY - 0.004 * S, sz * (hw * 0.56));
                animGroup.add(wr);
            }
        }
        tipCapGeo.dispose();
    }
    rivetGeo.dispose();

    // 7. Chunky Faceted Steel Leaf Spearhead (Hero Blade Layer)
    const bladeBaseY = ricassoY + L.ricassoH * 0.40;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matIron, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore || nightMode,
        name: 'spear_head_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 8. Optional Skinned Cloth Pennon Tassel (Structure Knob, <= 0.16m)
    if (hasBannerTassel) {
        const tasselAnchorY = socketBaseY + 0.018 * S;
        const ringGeo = new THREE.TorusGeometry(L.rSocket * 1.18, 0.007 * S, 6, 14);
        const tasselRing = makeMesh('tassel_collar_ring', ringGeo, matTrim);
        tasselRing.rotation.x = Math.PI * 0.5;
        tasselRing.position.set(0, tasselAnchorY, 0);
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        const tasselKnot = makeMesh('tassel_knot', knotGeo, matTassel);
        tasselKnot.position.set(0, tasselAnchorY - 0.006 * S, -L.rSocket * 1.18);
        animGroup.add(tasselKnot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tasselAnchorY - 0.010 * S, -L.rSocket * 1.18], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('spear_tassel', [
            [0, 0, 0],
            [0.010 * S, -0.072 * S, -0.022 * S],
            [0.016 * S, -0.148 * S, -0.036 * S]
        ], [0.018 * S, 0.028 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_spear_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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