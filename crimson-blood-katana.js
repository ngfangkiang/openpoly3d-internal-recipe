// Asset: crimson_blood_katana | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Description: A legendary katana forged from obsidian steel, coursing with glowing crimson blood energy.
// Includes a traditional curved blade, customized circular tsuba guard, and an active energy core gem.

export const meta = {
    id: 'crimson_blood_katana',
    name: 'Crimson Blood Katana',
    pack: 'feudal_japan',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'katana', 'sword', 'samurai', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.68, max: 0.98, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.12, min: 0.09, max: 0.15, step: 0.01 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Blood Katana', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.82, guardWidth: 0.12, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slayer Wakizashi', values: { rarity: 'rare', accentColor: '', bladeLength: 0.68, guardWidth: 0.09, hasPommelTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Shogun Odachi', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.98, guardWidth: 0.15, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Blood Moon Odachi', values: { rarity: 'epic', accentColor: '#FF1A40', bladeLength: 0.88, guardWidth: 0.12, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ronin Nodachi', values: { rarity: 'epic', accentColor: '#FF8000', bladeLength: 0.82, guardWidth: 0.11, hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['feudal_samurai_armor', 'ronin_straw_hat', 'crimson_scabbard', 'bamboo_diorama_base'],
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.68, 0.98, 0.82);
    const guardWidth = clamp(options.guardWidth, 0.09, 0.15, 0.12);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 60-30-10 Color Scheme
    const PALETTES = {
        rare: { blade: '#C4CCD4', guard: '#5B626B', core: '#2E3238', grip: '#701E27', tassel: '#9E2B35', glow: '#FF3B50' },
        epic: { blade: '#EBEBEB', guard: '#D4A24C', core: '#1E1E22', grip: '#111113', tassel: '#99152C', glow: '#FF1A40' },
        legendary: { blade: '#1A1A1D', guard: '#C93B4B', core: '#2B2B30', grip: '#1A1A1F', tassel: '#9E1527', glow: '#FF002B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, gripLen: 0.24 * S, gripR: 0.022 * S,
        guardW: guardWidth * S, guardH: 0.015 * S, guardThickX: guardWidth * S,
        bladeLen: bladeLength * S, bladeWBase: 0.045 * S, bladeThickX: 0.016 * S
    });

    // PBR Roughness Spread
    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.40);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.50);
        }
    });

    // 1. Traditional wrapped grip assembly
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.008 * S;

    // 2. Custom circular Katana Tsuba guard
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.guardW * 0.5, 0], [-L.guardW * 0.35, L.guardW * 0.35],
        [0, L.guardW * 0.5], [L.guardW * 0.35, L.guardW * 0.35],
        [L.guardW * 0.5, 0], [L.guardW * 0.35, -L.guardW * 0.35],
        [0, -L.guardW * 0.5], [-L.guardW * 0.35, -L.guardW * 0.35]
    ], L.guardH, 0.006 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const tsubaMesh = markNamedPart(makeMesh('weapon_tsuba', tsubaGeo, matGuard));
    tsubaMesh.position.set(0, guardY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    // Habaki blade collar (secondary support)
    const habakiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.35, 0.048 * S, L.bladeWBase * 1.25, 0.004 * S, 2, 2.5));
    const habaki = markNamedPart(makeMesh('weapon_habaki', habakiGeo, matCore));
    habaki.position.set(0, guardY + 0.026 * S, 0);
    animGroup.add(habaki);
    habakiGeo.dispose();

    // 3. Curved Katana Blade (sculpted using 2D beveled extrusion)
    // Curvature is baked along the Z axis (forward edge is cutting edge, curved slightly backward)
    const curvePoints = [];
    const segments = 16;
    const maxBladeHeight = L.bladeLen;
    const backSweep = 0.065 * S; // Arc curvature

    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const y = guardY + 0.045 * S + t * maxBladeHeight;
        const z = -Math.pow(t, 2) * backSweep; // Parabolic backward sweep curve
        const width = L.bladeWBase * (1.0 - t * 0.28); // Slightly tapered to the tip
        curvePoints.push([z, y, width]);
    }

    const bladePoints2D = [];
    // We outline the curved blade shell
    for (let i = 0; i <= segments; i++) {
        const [z, y, w] = curvePoints[i];
        bladePoints2D.push([z - w * 0.5, y]); // Spine spine side
    }
    // Tip profile
    const tipZ = curvePoints[segments][0];
    const tipY = curvePoints[segments][1];
    bladePoints2D.push([tipZ + L.bladeWBase * 0.08, tipY + 0.024 * S]);

    for (let i = segments; i >= 0; i--) {
        const [z, y, w] = curvePoints[i];
        bladePoints2D.push([z + w * 0.5, y]); // Cutting side
    }

    const katanaBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bladePoints2D, L.bladeThickX, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }
    ));
    const katanaBlade = markNamedPart(makeMesh('weapon_katana_blade', katanaBladeGeo, matBlade));
    animGroup.add(katanaBlade);
    katanaBladeGeo.dispose();

    // 4. Decal detailing: Engraved dragon/blood moon motif on Habaki collar
    const clanDecalMat = makeCanvasDecal('mat_wpn_clan', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        // Crescent Blood Moon motif
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.62, h * 0.44, w * 0.30, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.28 });
    mountSurfaceDecal('weapon_habaki_decal', habaki, clanDecalMat, [0.038 * S, 0.038 * S], { face: '+x', surfaceOffset: 0.0032 * S, parent: animGroup });

    // 5. Active Energy Core Gem inside Tsuba
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    const coreGem = makeMesh('weapon_core_gem', gemGeo, matGem, false);
    coreGem.position.set(0, 0, L.guardW * 0.36); // Positioned slightly out of the Tsuba slot as a jewel insert
    corePivot.add(coreGem);
    gemGeo.dispose();

    // 6. Tassel (Tsuka-ito / Silk Rumbai) Hanging at Kashira pommel end
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.014 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.005 * S, -0.06 * S, -0.008 * S], [0.010 * S, -0.130 * S, -0.012 * S]
        ], [0.012 * S, 0.020 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Handheld Showcase Rig Interface Sockets
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.08 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY + 0.024 * S, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    
    // Exact Box/Capsule Collider wrapper
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}