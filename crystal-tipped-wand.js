// Asset: crystal_tipped_wand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase | AlignMode: locked
// Target Persona: mage_chibi (Mage/Cleric/Chibi) | SSOT Spec: v1.0

export const meta = {
    id: 'crystal_tipped_wand',
    name: 'Crystal Tipped Wand',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core', 'magic_focus'],
    sceneTags: ['weapon', 'wand', 'staff', 'mage', 'cleric', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wandLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.42, max: 0.62, step: 0.04 },
        crystalSize: { type: 'number', group: 'proportion', default: 0.08, min: 0.06, max: 0.10, step: 0.01 },
        hasClawProngs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Star Wand', values: { rarity: 'epic', accentColor: '', wandLength: 0.52, crystalSize: 0.08, hasClawProngs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'S習 Apprentice Wand', values: { rarity: 'rare', accentColor: '', wandLength: 0.42, crystalSize: 0.06, hasClawProngs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Archmage Wand', values: { rarity: 'legendary', accentColor: '', wandLength: 0.62, crystalSize: 0.10, hasClawProngs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Nebula Wand', values: { rarity: 'epic', accentColor: '#FF3B6B', wandLength: 0.52, crystalSize: 0.085, hasClawProngs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sovereign Scepter', values: { rarity: 'legendary', accentColor: '#00E5FF', wandLength: 0.48, crystalSize: 0.09, hasClawProngs: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crystal_tipped_staff', 'golden_vinyl_ranger', 'stylized_treasure_chest', 'celestial_grimoire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wandLength = clamp(options.wandLength, 0.42, 0.62, 0.52);
    const crystalSize = clamp(options.crystalSize, 0.06, 0.10, 0.08);
    const hasClawProngs = options.hasClawProngs !== undefined ? Boolean(options.hasClawProngs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, wandLength, crystalSize, hasClawProngs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 5-Tier PBR Roughness Ladder & 60-30-10 Color Palettes
    const PALETTES = {
        rare: { coreShaft: '#6E4726', collar: '#8A95A5', hardware: '#B8C4D0', crystal: '#8FD3F4', glow: '#00E5FF' }, // Scribe
        epic: { coreShaft: '#5A3A22', collar: '#3A414A', hardware: '#D4A24C', crystal: '#FF3B6B', glow: '#FF3B6B' }, // Arcane Star
        legendary: { coreShaft: '#3A2838', collar: '#5A4A78', hardware: '#D4A24C', crystal: '#A371F7', glow: '#A371F7' } // Cosmos
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.16 * S,
        gripR: 0.018 * S,
        shaftLen: wandLength * S,
        shaftRBase: 0.016 * S,
        shaftRTip: 0.011 * S,
        crownW: 0.076 * S,
        crownH: 0.088 * S,
        crystalW: crystalSize * S,
        crystalH: crystalSize * 1.6 * S
    });

    // Material Slots Registration
    const matShaft = makeMat('mat_wpn_shaft', 'wood_natural', { color: pal.coreShaft, roughness: 0.76, metalness: 0.04, microKind: 'bark' });
    const matCollar = makeMat('mat_wpn_collar', 'secondary_trim', { color: pal.collar, roughness: 0.44, metalness: 0.08, microKind: 'rubber' });
    const matHardware = makeMat('mat_wpn_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matCrystal = makeMat('mat_wpn_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_shaft) matByName.mat_wpn_shaft.color.set(p.coreShaft);
        if (matByName.mat_wpn_collar) matByName.mat_wpn_collar.color.set(p.collar);
        if (matByName.mat_wpn_hardware) matByName.mat_wpn_hardware.color.set(p.hardware);
        if (matByName.mat_wpn_crystal) {
            matByName.mat_wpn_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_wpn_crystal, g, 0.40);
            setNightEmissive(matByName.mat_wpn_crystal, g, 1.50);
        }
    });

    // 1. Grip Layer (buildSculptedWeaponGrip centered around [0,0,0])
    const gripRes = buildSculptedWeaponGrip({ grip: matCollar, metal: matHardware, gem: matCrystal }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Shaft Structure (Tapered wood wand body rising in +Y)
    const shaftSegments = 8;
    const points = [];
    for (let i = 0; i <= shaftSegments; i++) {
        const t = i / shaftSegments;
        const y = gripRes.topY + t * (L.shaftLen - L.gripLen - L.crownH * 0.4);
        const r = L.shaftRBase * (1.0 - t) + L.shaftRTip * t;
        points.push(new THREE.Vector3(0, y, 0), r);
    }
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftRBase * 1.8, L.shaftLen - L.gripLen - L.crownH * 0.4, L.shaftRBase * 1.8, 0.006 * S, 2, 2.35));
    const shaftMesh = markNamedPart(makeMesh('weapon_shaft', shaftGeo, matShaft));
    shaftMesh.position.set(0, gripRes.topY + (L.shaftLen - L.gripLen - L.crownH * 0.4) * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 3. Middle Accent Bands / Runes
    const bandY = gripRes.topY + (L.shaftLen - L.gripLen) * 0.42;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftRBase * 2.3, 0.024 * S, L.shaftRBase * 2.3, 0.004 * S, 2, 2.5));
    const midBand = makeMesh('weapon_mid_band', bandGeo, matHardware);
    midBand.position.set(0, bandY, 0);
    animGroup.add(midBand);
    bandGeo.dispose();

    // 4. Crown Collar (Supports the floating focal core)
    const crownBaseY = gripRes.topY + (L.shaftLen - L.gripLen - L.crownH * 0.35);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 0.72, L.crownH * 0.38, L.crownW * 0.72, 0.008 * S, 2, 2.5));
    const collarMesh = markNamedPart(makeMesh('weapon_crown_collar', collarGeo, matHardware));
    collarMesh.position.set(0, crownBaseY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Secondary Asymmetric Accents: Arcane Decal Crest on the Collar Face
    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.collar;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.3, 0, Math.PI * 2);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.28 });
    mountSurfaceDecal('collar_sigil', collarMesh, crestMat, [0.038 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Claw Prongs embracing the Floating Crystal Core (Structure-conditional)
    if (hasClawProngs) {
        const prongW = 0.012 * S;
        const prongD = 0.016 * S;
        const prongH = L.crownH * 0.78;
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(prongW, prongH, prongD, 0.004 * S, 2, 2.5));
        for (let i = 0; i < 3; i++) {
            const angle = (i * Math.PI * 2) / 3;
            const px = Math.cos(angle) * (L.crownW * 0.34);
            const pz = Math.sin(angle) * (L.crownW * 0.34);
            const prong = makeMesh(`crown_prong_${i}`, prongGeo, matHardware);
            prong.position.set(px, crownBaseY + prongH * 0.42, pz);
            prong.rotation.y = -angle;
            prong.rotation.z = 0.12; // Inward tilt embracing the focal point
            animGroup.add(prong);
        }
        prongGeo.dispose();
    }

    // 5. Kinematic Floating Focal Crystal Core (Core Pivot with idle spin & bob)
    const crystalCenterY = crownBaseY + L.crownH * 0.72;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, crystalCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));

    // Beautiful Faceted Octahedral Crystal Gem Core
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.crystalW * 0.5, 0)));
    const gemMesh = makeMesh('weapon_core_crystal', gemGeo, matCrystal, false);
    gemMesh.scale.set(1.0, L.crystalH / L.crystalW, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 6. Sockets & Rigid Colliders setup
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    // Handheld wands under 1.2m do not require grip_offhand, but we add an alternative grip socket
    addSocket('grip_offhand', animGroup, [0, -0.06 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, crystalCenterY + L.crystalH * 0.5 + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_wand_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}