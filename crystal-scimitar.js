// Asset: crystal_scimitar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Curved faceted crystal scimitar with gilded S-guard, rotating arcane core, spine clasps & skinned tassel.
// Pivot: grip-center (locked) | Tip: +Y | Cutting edge: +Z | Spine: -Z

export const meta = {
    id: 'crystal_scimitar',
    name: 'Crystal Scimitar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_slash', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'scimitar', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.66, max: 1.06, step: 0.08 },
        curveSweep: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.30, step: 0.04 },
        crystalClusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Crystal Scimitar', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.86, curveSweep: 0.22, crystalClusters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sapphire Cutlass', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, curveSweep: 0.14, crystalClusters: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Prism Shamshir', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.06, curveSweep: 0.30, crystalClusters: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Voidblade', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.90, curveSweep: 0.24, crystalClusters: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Crescent Sabre', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, curveSweep: 0.28, crystalClusters: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['crystal_buckler_shield', 'arcane_desert_mage', 'crystal_throwing_chakram', 'enchanted_gem_pedestal'],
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
    const bladeLength = clamp(options.bladeLength, 0.66, 1.06, 0.86);
    const curveSweep = clamp(options.curveSweep, 0.14, 0.30, 0.22);
    const crystalClusters = options.crystalClusters !== undefined ? Boolean(options.crystalClusters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, curveSweep, crystalClusters, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#4CC9F0', crystalShard: '#72EFDD', guard: '#B8C4D0', spine: '#323A46', grip: '#4D3324', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#9B5DE5', crystalShard: '#C77DFF', guard: '#9DA7B8', spine: '#282438', grip: '#3B283A', tassel: '#B5179E', glow: '#FF3B6B' },
        legendary: { crystal: '#38BDF8', crystalShard: '#A5F3FC', guard: '#D4A24C', spine: '#2C323E', grip: '#5A3A22', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        guardThickX: 0.064 * S,
        bladeLen: bladeLength * S,
        curveSweep: curveSweep * S,
        bladeThickX: 0.044 * S,
        spineThickX: 0.060 * S,
        rGem: 0.042 * S,
        rRivet: 0.010 * S,
        rPommelRing: 0.020 * S,
        crystalClusters
    });

    const matCrystal = makeMat('mat_scim_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matShard = makeMat('mat_scim_shard', 'glass_clear', {
        color: pal.crystalShard, roughness: 0.10, metalness: 0.14, clearcoat: 0.90, clearcoatRoughness: 0.06
    });
    const matGuard = makeMat('mat_scim_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSpine = makeMat('mat_scim_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_scim_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scim_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scim_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scim_crystal) matByName.mat_scim_crystal.color.set(p.crystal);
        if (matByName.mat_scim_shard) matByName.mat_scim_shard.color.set(p.crystalShard);
        if (matByName.mat_scim_guard) matByName.mat_scim_guard.color.set(p.guard);
        if (matByName.mat_scim_spine) matByName.mat_scim_spine.color.set(p.spine);
        if (matByName.mat_scim_grip) matByName.mat_scim_grip.color.set(p.grip);
        if (matByName.mat_scim_tassel) matByName.mat_scim_tassel.color.set(p.tassel);
        if (matByName.mat_scim_gem) {
            matByName.mat_scim_gem.color.set(g);
            setDayEmissive(matByName.mat_scim_gem, g, 0.35);
            setNightEmissive(matByName.mat_scim_gem, g, 1.55);
        }
    });

    // 1. Ergonomic wrapped grip, crescent pommel beak & skinned silk tassel
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelBeakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.022 * S], [0.028 * S, 0.024 * S], [0.072 * S, 0.008 * S],
        [0.088 * S, -0.024 * S], [0.052 * S, -0.042 * S], [0.008 * S, -0.028 * S],
        [-0.036 * S, -0.018 * S]
    ], 0.052 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const pommelBeak = markNamedPart(makeMesh('pommel_crescent_beak', pommelBeakGeo, matGuard));
    pommelBeak.position.set(0, gripRes.pommelBottomY + 0.022 * S, 0.008 * S);
    animGroup.add(pommelBeak);
    pommelBeakGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`pommel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSpine);
        pRiv.position.set(sx * 0.028 * S, gripRes.pommelBottomY + 0.012 * S, 0.032 * S);
        animGroup.add(pRiv);
    }

    const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, -0.006 * S);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const beadGeo = new THREE.OctahedronGeometry(0.015 * S, 1);
    const tasselBead = makeMesh('tassel_bead_cap', beadGeo, matGuard);
    tasselBead.position.set(0, gripRes.pommelBottomY - 0.024 * S, -0.008 * S);
    animGroup.add(tasselBead);
    beadGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.024 * S, -0.008 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('weapon_tassel', [
        [0, 0, 0], [0.006 * S, -0.068 * S, -0.014 * S], [0.012 * S, -0.142 * S, -0.022 * S]
    ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted S-curve scimitar crossguard, bezels & rotating core_pivot crystal heart
    const guardY = gripRes.topY + 0.024 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.148 * S, 0.062 * S], [-0.122 * S, 0.012 * S], [-0.064 * S, -0.026 * S],
        [0.0, -0.042 * S], [0.072 * S, -0.032 * S], [0.142 * S, -0.064 * S],
        [0.172 * S, -0.036 * S], [0.156 * S, 0.006 * S], [0.092 * S, 0.022 * S],
        [0.044 * S, 0.046 * S], [-0.038 * S, 0.048 * S], [-0.095 * S, 0.042 * S],
        [-0.128 * S, 0.082 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.042 * S, 0.042 * S, 0.011 * S, 2, 2.5));
    const finialF = makeMesh('guard_finial_f', finialGeo, matSpine);
    finialF.position.set(0, guardY - 0.038 * S, 0.154 * S);
    animGroup.add(finialF);
    const finialB = makeMesh('guard_finial_b', finialGeo, matSpine);
    finialB.position.set(0, guardY + 0.064 * S, -0.132 * S);
    animGroup.add(finialB);
    finialGeo.dispose();

    for (const sx of [-1, 1]) {
        const rivF = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_f`, rivetGeo, matSpine);
        rivF.position.set(sx * (L.guardThickX * 0.50), guardY - 0.012 * S, 0.092 * S);
        animGroup.add(rivF);
        const rivB = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_b`, rivetGeo, matSpine);
        rivB.position.set(sx * (L.guardThickX * 0.50), guardY + 0.022 * S, -0.088 * S);
        animGroup.add(rivB);
    }

    const bezelGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 16);
    bezelGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`guard_bezel_ring_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matSpine);
        bezel.position.set(sx * (L.guardThickX * 0.50 + 0.004 * S), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    coreGeo.scale(1.0, 1.22, 1.0);
    corePivot.add(makeMesh('weapon_core_gem', coreGeo, matGem, false));
    coreGeo.dispose();

    // 3. Ricasso collar with dual-sided crescent & star arcane decal
    const bladeBaseY = guardY + 0.036 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX + 0.012 * S, 0.096 * S, 0.128 * S, 0.013 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso_collar', ricassoGeo, matSpine));
    ricasso.position.set(0, bladeBaseY + 0.036 * S, 0.002 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scim_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.spine;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.48, h * 0.50, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.spine;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.58, h * 0.46, w * 0.23, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.66, h * 0.30);
        ctx2d.lineTo(w * 0.72, h * 0.44);
        ctx2d.lineTo(w * 0.84, h * 0.48);
        ctx2d.lineTo(w * 0.72, h * 0.54);
        ctx2d.lineTo(w * 0.66, h * 0.66);
        ctx2d.lineTo(w * 0.60, h * 0.54);
        ctx2d.lineTo(w * 0.48, h * 0.48);
        ctx2d.lineTo(w * 0.60, h * 0.44);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.068 * S, 0.068 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Faceted curved crystal scimitar blade + dark metallic spine cradle + recessed arcane ridge
    const bl = L.bladeLen;
    const sw = L.curveSweep;

    const evalSpine = (t) => {
        const y = bl * t;
        const z = -0.044 * S - sw * (t * t * 1.02);
        const dy = bl;
        const dz = -sw * (2.04 * t);
        return { y: bladeBaseY + y, z, rx: Math.atan2(dz, dy) };
    };

    const crystalBladeRaw = makeBeveledExtrude([
        [-0.044 * S, 0.0],
        [0.056 * S, 0.0],
        [0.072 * S + sw * 0.10, bl * 0.18],
        [0.094 * S + sw * 0.14, bl * 0.38],
        [0.112 * S + sw * 0.05, bl * 0.58],
        [0.098 * S - sw * 0.16, bl * 0.76],
        [0.046 * S - sw * 0.52, bl * 0.90],
        [-sw * 1.00, bl],
        [-0.024 * S - sw * 0.78, bl * 0.84],
        [-0.032 * S - sw * 0.44, bl * 0.66],
        [-0.038 * S - sw * 0.22, bl * 0.44],
        [-0.042 * S - sw * 0.08, bl * 0.22]
    ], L.bladeThickX, 0.015 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const crystalBladeGeo = bakeConvexEdgeHighlight(makeFaceted(crystalBladeRaw, true), 0.16);
    const crystalBlade = markNamedPart(makeMesh('weapon_crystal_blade', crystalBladeGeo, matCrystal));
    crystalBlade.position.set(0, bladeBaseY, 0);
    animGroup.add(crystalBlade);
    crystalBladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.008 * S],
        [-0.008 * S - sw * 0.08, bl * 0.22],
        [-0.004 * S - sw * 0.22, bl * 0.44],
        [-0.002 * S - sw * 0.44, bl * 0.66],
        [-0.026 * S - sw * 0.66, bl * 0.78],
        [-0.058 * S - sw * 0.44, bl * 0.66],
        [-0.066 * S - sw * 0.22, bl * 0.44],
        [-0.070 * S - sw * 0.08, bl * 0.22],
        [-0.068 * S, -0.008 * S]
    ], L.spineThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matSpine));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.008 * S, bl * 0.14],
        [0.022 * S + sw * 0.03, bl * 0.36],
        [0.026 * S - sw * 0.07, bl * 0.58],
        [0.004 * S - sw * 0.24, bl * 0.74],
        [-0.012 * S - sw * 0.14, bl * 0.56],
        [-0.008 * S - sw * 0.02, bl * 0.35]
    ], L.bladeThickX + 0.012 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const fullerMesh = makeMesh('weapon_blade_fuller_ridge', fullerGeo, matGuard);
    fullerMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(fullerMesh);
    fullerGeo.dispose();

    // 5. Three metallic spine clasps with rivets & glowing arcane rune gems
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX + 0.014 * S, 0.044 * S, 0.064 * S, 0.009 * S, 2, 2.5));
    const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14);
    runeGemGeo.scale(1.55, 1.10, 0.85);

    const claspTs = [0.22, 0.44, 0.64];
    for (let i = 0; i < claspTs.length; i++) {
        const st = evalSpine(claspTs[i]);
        const clasp = makeMesh(`blade_clasp_${i + 1}`, claspGeo, matGuard);
        clasp.position.set(0, st.y, st.z + 0.008 * S);
        clasp.rotation.x = st.rx;
        animGroup.add(clasp);

        const runeGem = makeMesh(`blade_rune_gem_${i + 1}`, runeGemGeo, matGem, false);
        runeGem.position.set(0, st.y, st.z + 0.014 * S);
        runeGem.rotation.x = st.rx;
        animGroup.add(runeGem);

        for (const sx of [-1, 1]) {
            const cRiv = makeMesh(`clasp_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSpine);
            cRiv.position.set(sx * (L.spineThickX * 0.50 + 0.007 * S), st.y, st.z - 0.008 * S);
            animGroup.add(cRiv);
        }
    }
    claspGeo.dispose();
    runeGemGeo.dispose();
    rivetGeo.dispose();

    // 6. Optional faceted crystal clusters sprouting along the spine and guard
    if (L.crystalClusters) {
        const makeShardMesh = (name, rBase, height, pos, rot) => {
            const raw = new THREE.ConeGeometry(rBase, height, 5, 1);
            raw.translate(0, height * 0.42, 0);
            const geo = bakeConvexEdgeHighlight(makeFaceted(raw, true), 0.18);
            const m = makeMesh(name, geo, matShard);
            m.position.set(pos[0], pos[1], pos[2]);
            m.rotation.set(rot[0], rot[1], rot[2]);
            animGroup.add(m);
            geo.dispose();
        };

        const sBase = evalSpine(0.14);
        makeShardMesh('crystal_spire_base_1', 0.024 * S, 0.115 * S, [0, sBase.y, sBase.z - 0.012 * S], [sBase.rx - 0.52, 0.18, 0.06]);
        makeShardMesh('crystal_spire_base_2', 0.017 * S, 0.078 * S, [0.012 * S, sBase.y + 0.032 * S, sBase.z - 0.014 * S], [sBase.rx - 0.72, -0.25, -0.14]);

        const sMid = evalSpine(0.38);
        makeShardMesh('crystal_spire_mid_1', 0.022 * S, 0.105 * S, [0, sMid.y, sMid.z - 0.010 * S], [sMid.rx - 0.48, -0.15, -0.05]);
        makeShardMesh('crystal_spire_mid_2', 0.015 * S, 0.070 * S, [-0.010 * S, sMid.y + 0.030 * S, sMid.z - 0.012 * S], [sMid.rx - 0.68, 0.22, 0.12]);

        makeShardMesh('crystal_spire_guard_b', 0.018 * S, 0.088 * S, [0, guardY + 0.062 * S, -0.128 * S], [-0.58, 0.10, 0]);
        makeShardMesh('crystal_spire_guard_f', 0.016 * S, 0.074 * S, [0, guardY - 0.044 * S, 0.152 * S], [2.45, -0.10, 0]);
    }

    // 7. Standard sockets & analytical collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bl, -sw], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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