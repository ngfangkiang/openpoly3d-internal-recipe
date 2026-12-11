// Asset: arcane_staff_magic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A magnificent, double-grip celestial wizard staff featuring a rotating outer ring, 
// a floating core energy gem, and an elegant velvet tassel.

export const meta = {
    id: 'arcane_staff_magic',
    name: 'Arcane Staff of Magic',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'magic_catalyst'],
    sceneTags: ['weapon', 'staff', 'wizard', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        staffLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.15 },
        crownScale: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.40, step: 0.04 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Grand Staff', values: { rarity: 'legendary', accentColor: '', staffLength: 1.75, crownScale: 0.32, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Catalyst Wand', values: { rarity: 'rare', accentColor: '', staffLength: 1.45, crownScale: 0.24, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archmage World-Ender', values: { rarity: 'legendary', accentColor: '', staffLength: 2.05, crownScale: 0.40, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Nebula Scepter', values: { rarity: 'epic', accentColor: '#FF3B6B', staffLength: 1.80, crownScale: 0.34, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Eldritch Spire staff', values: { rarity: 'epic', accentColor: '#00E5FF', staffLength: 1.65, crownScale: 0.36, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'aegis_kite_shield', 'golden_aegis_greatsword', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const staffLength = clamp(options.staffLength, 1.45, 2.05, 1.75);
    const crownScaleVal = clamp(options.crownScale, 0.24, 0.40, 0.32);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, staffLength, crownScale: crownScaleVal, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { coreShaft: '#7A828E', metal: '#8E99A8', wrap: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { coreShaft: '#3A414A', metal: '#5A4A78', wrap: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { coreShaft: '#6E4726', metal: '#D4A24C', wrap: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Dynamic layout calculation based on parameters
    const totalStaffHeight = staffLength * S;
    const crownH = crownScaleVal * S;
    const halfStaffH = totalStaffHeight * 0.5;

    // Strict Layout Schema
    const L = strictLayout({
        S,
        shaftHeight: (totalStaffHeight - crownH) * S,
        shaftR: 0.024 * S,
        gripLen: 0.28 * S,
        gripR: 0.028 * S,
        crownW: 0.26 * S,
        crownH,
        pommelR: 0.048 * S,
        gemR: 0.042 * S
    });

    // Material setups according to PBR roughness ladder
    const matShaft = makeMat('mat_staff_shaft', 'wood_natural', { color: pal.coreShaft, roughness: 0.72, metalness: 0.04, microKind: 'bark' });
    const matMetal = makeMat('mat_staff_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matWrap = makeMat('mat_staff_wrap', 'secondary_trim', { color: pal.wrap, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matTassel = makeMat('mat_staff_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_staff_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_staff_shaft) matByName.mat_staff_shaft.color.set(p.coreShaft);
        if (matByName.mat_staff_metal) matByName.mat_staff_metal.color.set(p.metal);
        if (matByName.mat_staff_tassel) matByName.mat_staff_tassel.color.set(p.tassel);
        if (matByName.mat_staff_gem) {
            matByName.mat_staff_gem.color.set(g);
            setDayEmissive(matByName.mat_staff_gem, g, 0.40);
            setNightEmissive(matByName.mat_staff_gem, g, 1.50);
        }
    });

    // We align the staff such that grip-center is at [0,0,0]
    // Height goes from -halfStaffH (pommel) to +halfStaffH (crown top)
    const minY = -halfStaffH;
    const maxY = halfStaffH;

    // --- Core Wooden Shaft construction ---
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, minY + 0.08 * S],
        [L.shaftR * 0.9, minY + 0.12 * S],
        [L.shaftR, minY * 0.4],
        [L.shaftR * 1.05, 0],
        [L.shaftR, maxY * 0.4],
        [L.shaftR * 0.9, maxY - crownH],
        [0, maxY - crownH]
    ], 12));
    const mainShaft = markNamedPart(makeMesh('staff_wooden_shaft', shaftGeo, matShaft));
    animGroup.add(mainShaft);
    shaftGeo.dispose();

    // --- Grips: 1. Main Grip (centered at [0,0,0]) ---
    const mainGripRes = buildSculptedWeaponGrip({ grip: matWrap, metal: matMetal }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    mainGripRes.group.position.set(0, 0, 0);
    animGroup.add(markNamedPart(mainGripRes.group));

    // --- Grips: 2. Offhand Grip (centered lower on shaft for two-handed stance) ---
    const offhandY = minY + L.gripLen * 1.15;
    const offhandGripRes = buildSculptedWeaponGrip({ grip: matWrap, metal: matMetal }, {
        scale: S, length: L.gripLen, radius: L.gripR * 0.95, wrapStyle: 'knurled_tactical'
    });
    offhandGripRes.group.position.set(0, offhandY, 0);
    animGroup.add(markNamedPart(offhandGripRes.group));

    // --- Sculpted Metallic Rings / Brackets (Tertiary details to lock the grip boundaries) ---
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.shaftR * 1.05, -0.012 * S],
        [L.shaftR * 1.25, -0.008 * S],
        [L.shaftR * 1.28, 0],
        [L.shaftR * 1.25, 0.008 * S],
        [L.shaftR * 1.05, 0.012 * S]
    ], 8));
    for (const hVal of [L.gripLen * 0.55, -L.gripLen * 0.55, offhandY + L.gripLen * 0.5, offhandY - L.gripLen * 0.5]) {
        const ring = makeMesh(`staff_bracket_ring_${hVal > 0 ? 'top' : 'bot'}`, ringGeo, matMetal);
        ring.position.set(0, hVal, 0);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    // --- Pommel Cap (Bottom of Staff) ---
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, minY],
        [L.pommelR * 0.5, minY + 0.015 * S],
        [L.pommelR, minY + 0.045 * S],
        [L.pommelR * 0.8, minY + 0.08 * S],
        [L.shaftR * 1.0, minY + 0.09 * S],
        [0, minY + 0.09 * S]
    ], 10));
    const pommel = markNamedPart(makeMesh('staff_pommel_cap', pommelGeo, matMetal));
    animGroup.add(pommel);
    pommelGeo.dispose();

    // --- Gem Core Pivot & Floating Celestial Gem at the bottom pommel (VFX / status anchor) ---
    const pommelCorePivot = markNamedPart(mountPivotAtLocal('pommel_core_pivot', animGroup, [0, minY + 0.045 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    pommelCorePivot.add(makeMesh('staff_pommel_gem', pommelGemGeo, matGem, false));
    pommelGemGeo.dispose();

    // --- Staff Crown (Celestial Ring and Crescent Spire at the Head) ---
    const crownBaseY = maxY - L.crownH;
    const crownCenterY = crownBaseY + L.crownH * 0.45;

    // Crown Base Collar Socket
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.shaftR * 0.9, crownBaseY],
        [L.shaftR * 1.4, crownBaseY + 0.024 * S],
        [L.shaftR * 1.3, crownBaseY + 0.068 * S],
        [L.shaftR * 0.8, crownBaseY + 0.082 * S],
        [0, crownBaseY + 0.082 * S]
    ], 12));
    const collar = markNamedPart(makeMesh('staff_crown_collar', collarGeo, matMetal));
    animGroup.add(collar);
    collarGeo.dispose();

    // Side crescent prongs / bracket arch holding the floating magical core
    const prongExtrudePoints = [
        [0, 0],
        [0.052 * S, 0.022 * S],
        [0.082 * S, 0.085 * S],
        [0.096 * S, 0.165 * S],
        [0.076 * S, 0.178 * S],
        [0.054 * S, 0.115 * S],
        [0.026 * S, 0.062 * S],
        [0, 0.035 * S]
    ];
    const prongGeoSideL = bakeConvexEdgeHighlight(makeBeveledExtrude(prongExtrudePoints, 0.038 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    
    // Left side prong
    const prongL = markNamedPart(makeMesh('staff_crown_prong_l', prongGeoSideL, matMetal));
    prongL.position.set(0.014 * S, crownBaseY + 0.052 * S, -0.019 * S);
    animGroup.add(prongL);

    // Right side prong (mirrored via local negative scale inside offset group)
    const prongRGroup = makeOffsetGroup(animGroup, 'staff_crown_prong_r_group', { rot: [0, Math.PI, 0] }, [ -0.014 * S, crownBaseY + 0.052 * S, 0.019 * S ]);
    const prongR = makeMesh('staff_crown_prong_r', prongGeoSideL, matMetal);
    prongRGroup.add(prongR);
    prongGeoSideL.dispose();

    // --- Interactive Kinematics: Rotary Celestial Outer Ring ---
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, crownCenterY, 0], {
        role: 'vfx_spinner', order: 'YXZ', axes: ['y'],
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));

    // Beautiful beveled astrological loop
    const ringLoopGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(0.138 * S, 0.014 * S, 6, 24)));
    const ringLoop = makeMesh('staff_crown_astrological_ring', ringLoopGeo, matMetal);
    ringLoop.rotation.x = Math.PI * 0.5; // aligned horizontally
    ringOuterPivot.add(ringLoop);
    ringLoopGeo.dispose();

    // 4 miniature crystal shards attached to the rotating ring
    const miniShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const theta = (i * Math.PI) / 2;
        const miniShard = makeMesh(`staff_astrological_shard_${i}`, miniShardGeo, matGem);
        miniShard.position.set(Math.cos(theta) * 0.138 * S, 0, Math.sin(theta) * 0.138 * S);
        ringOuterPivot.add(miniShard);
    }
    miniShardGeo.dispose();

    // --- Floating Magical Core Gem (Primary focal energy core) ---
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crownCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    
    // Multi-faceted crystal cluster
    const mainGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.gemR, 0)));
    const mainGem = makeMesh('staff_crown_magical_core', mainGemGeo, matGem, false);
    corePivot.add(mainGem);
    mainGemGeo.dispose();

    // Decal applied onto the crown collar to project mystical runes
    const runeDecalMat = makeCanvasDecal('mat_staff_runes_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 36px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('✦ A R C A N E ✦', w * 0.5, h * 0.4, w * 0.8);
        ctx2d.fillText('★ M A G I C ★', w * 0.5, h * 0.7, w * 0.8);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('staff_collar_runes', collar, runeDecalMat, [0.068 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // --- Pommel Hanging Tassel ---
    if (hasPommelTassel) {
        // Torus Ring for connecting the tassel
        const connectionRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const connectRing = makeMesh('staff_tassel_connection_ring', connectionRingGeo, matMetal);
        connectRing.position.set(0, minY - 0.006 * S, 0);
        connectRing.rotation.x = Math.PI * 0.5;
        animGroup.add(connectRing);
        connectionRingGeo.dispose();

        // Dynamic joint & skinned tube for flowing cloth tassel
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, minY - 0.012 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('staff_tassel_ribbon', [
            [0, 0, 0], [0.006 * S, -0.06 * S, -0.008 * S], [0.012 * S, -0.130 * S, -0.014 * S]
        ], [0.014 * S, 0.020 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel_node', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // --- Sockets Configuration ---
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, maxY + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_breath'] });

    // Colliders (Single capsule wrapping the long shaft & crown)
    addAutoCollider(animGroup, { name: 'col_staff_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}