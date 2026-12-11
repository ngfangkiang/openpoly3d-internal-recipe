// Asset: ammunition_bandolier | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | RigClass: hinge_mechanism | Commercial Pop-Mart Style

export const meta = {
    id: 'ammunition_bandolier',
    name: 'Ammunition Bandolier',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_chest', 'ammo_quiver'],
    sceneTags: ['wearable', 'bandolier', 'ammo', 'military', 'scifi', 'wild_west', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        bulletCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 1 },
        strapWidth: { type: 'number', group: 'proportion', default: 0.042, min: 0.035, max: 0.052, step: 0.002 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Bandolier', values: { rarity: 'uncommon', accentColor: '', fitClearance: 1.0, bulletCount: 8, strapWidth: 0.042, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Strap', values: { rarity: 'common', accentColor: '', fitClearance: 0.95, bulletCount: 6, strapWidth: 0.036, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Gunner Belt', values: { rarity: 'epic', accentColor: '', fitClearance: 1.12, bulletCount: 11, strapWidth: 0.050, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Cyber Ammo', values: { rarity: 'epic', accentColor: '#00E5FF', fitClearance: 1.0, bulletCount: 9, strapWidth: 0.042, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Demolition Bandolier', values: { rarity: 'epic', accentColor: '#FF9E2C', fitClearance: 1.05, bulletCount: 7, strapWidth: 0.048, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['military_ranger_chest', 'heavy_assault_rifle', 'scifi_tactical_helmet', 'ammo_crate_loot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        createHumanoidTorsoSpec, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'epic'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const bulletCount = Math.round(clamp(options.bulletCount, 6, 12, 8));
    const strapWidth = clamp(options.strapWidth, 0.035, 0.052, 0.042);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, fitClearance, bulletCount, strapWidth, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { strap: '#5A3A22', pouch: '#4A2E1B', metal: '#7A828E', shell: '#8E99A8', glow: '#B8C4D0' },
        uncommon: { strap: '#2E6F40', pouch: '#3B8C5A', metal: '#D4A24C', shell: '#D4A24C', glow: '#FF9E2C' },
        epic: { strap: '#3A414A', pouch: '#1C1F24', metal: '#B8C4D0', shell: '#FF3B6B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const clr = evalWearableClearance('ammo_quiver', {
        fitClearance,
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        strapW: strapWidth * S,
        strapThick: 0.008 * S,
        bulletR: 0.011 * S,
        bulletH: 0.046 * S,
        pouchW: 0.054 * S,
        pouchH: 0.068 * S,
        pouchD: 0.032 * S
    });

    // PBR Roughness ladder config
    const matStrap = makeMat('mat_bnd_strap', 'secondary_trim', { color: pal.strap, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: roleProfile.weatheringPreset });
    const matPouch = makeMat('mat_bnd_pouch', 'secondary_trim', { color: pal.pouch, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: roleProfile.weatheringPreset });
    const matBuckle = makeMat('mat_bnd_buckle', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matBulletShell = makeMat('mat_bnd_shell', 'metal_hardware', { color: pal.shell, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matEnergyGlow = makeMat('mat_bnd_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bnd_strap) matByName.mat_bnd_strap.color.set(p.strap);
        if (matByName.mat_bnd_pouch) matByName.mat_bnd_pouch.color.set(p.pouch);
        if (matByName.mat_bnd_buckle) matByName.mat_bnd_buckle.color.set(p.metal);
        if (matByName.mat_bnd_shell) matByName.mat_bnd_shell.color.set(p.shell);
        if (matByName.mat_bnd_glow) {
            matByName.mat_bnd_glow.color.set(g);
            setDayEmissive(matByName.mat_bnd_glow, g, 0.2);
            setNightEmissive(matByName.mat_bnd_glow, g, 1.5);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, 0, 0], {
        role: 'accessory_root', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Generate conformed cross-chest bandolier belt geometry
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: 0.68, buildWidth: roleProfile.hostBuildWidth });
    const startAnchor = new THREE.Vector3(-0.16 * S, 0.58 * S, 0.15 * S); // Right shoulder front
    const endAnchor = new THREE.Vector3(0.16 * S, 0.14 * S, 0.14 * S);   // Left hip back

    const strapGeo = makeTorsoConformedStrap(torsoSpec, startAnchor, endAnchor, {
        mode: 'cross_chest',
        clearance: 0.014 * S,
        strapWidth: L.strapW,
        strapThick: L.strapThick,
        inBackMountSpace: true,
        zeroOrigin: true
    });

    const mainStrapMesh = makeMesh('bandolier_strap', strapGeo, matStrap);
    bodyPivot.add(mainStrapMesh);

    // Build central adjustment metal buckle
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.34, 0.016 * S, L.strapW * 1.08, 0.006 * S, 2, 2.5));
    const buckleMesh = makeMesh('bandolier_buckle', buckleGeo, matBuckle);
    buckleMesh.position.set(-0.06 * S, 0.44 * S, 0.162 * S);
    buckleMesh.rotation.set(0.12, 0.45, -0.35);
    bodyPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Spawn conformed bullet pockets and bullets along the chest curve
    const bulletGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bulletR * 2, L.bulletH, L.bulletR * 2, L.bulletR * 0.92, 4, 2.3), 0.12);
    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bulletR * 2.5, L.bulletH * 0.72, L.bulletR * 2.3, L.bulletR * 0.48, 2, 2.2));
    const fuseGeo = new THREE.SphereGeometry(L.bulletR * 0.68, 8, 6);

    for (let i = 0; i < bulletCount; i++) {
        const t = 0.28 + (i / (bulletCount - 1)) * 0.44; // Anchor along mid-strap path
        const slice = torsoSpec.evalOuterAtY((0.54 - (t * 0.46)) * S, 0.015 * S);
        const ang = -Math.PI * 0.32 + t * Math.PI * 0.65; // Sweep angle from front-right to front-left
        const pos = torsoSpec.evalOuterSurfaceAt((0.54 - (t * 0.46)) * S, ang, 0.018 * S);

        const bulletOffset = makeOffsetGroup(bodyPivot, `bullet_offset_${i}`, {
            pos: [pos.x, pos.y, pos.z],
            rot: [0.12, -ang + Math.PI * 0.5, 0.08]
        });

        // Ammo casing sleeve (leather socket)
        const sleeve = makeMesh(`sleeve_${i}`, sleeveGeo, matPouch);
        sleeve.position.set(0, 0, 0);
        bulletOffset.add(sleeve);

        // Solid heavy bullet model
        const bullet = makeMesh(`bullet_${i}`, bulletGeo, matBulletShell);
        bullet.position.set(0, 0.012 * S, 0.008 * S);
        bulletOffset.add(bullet);

        // Glowing core fusion primer on high tiers or sci-fi accent tip
        const fuse = makeMesh(`bullet_fuse_${i}`, fuseGeo, matEnergyGlow);
        fuse.position.set(0, 0.012 * S + L.bulletH * 0.50, 0.008 * S);
        bulletOffset.add(fuse);
    }

    bulletGeo.dispose();
    sleeveGeo.dispose();
    fuseGeo.dispose();

    // Add asymmetric utility pouches at the bottom hip anchor
    const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.008 * S, 2, 2.3));
    const pouchFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pouchW * 1.08, 0.024 * S, L.pouchD * 1.15, 0.005 * S, 2, 2.4));

    for (const sx of [-1, 1]) {
        const pz = sx > 0 ? 0.06 * S : -0.04 * S;
        const pouchGroup = makeOffsetGroup(bodyPivot, `utility_pouch_${sx > 0 ? 'f' : 'b'}`, {
            pos: [0.14 * S, 0.16 * S, 0.15 * S + pz],
            rot: [0.15, 0.56 * sx, -0.12]
        });

        const pouch = makeMesh(`pouch_body_${sx > 0 ? 'f' : 'b'}`, pouchGeo, matPouch);
        pouchGroup.add(pouch);

        const flap = makeMesh(`pouch_flap_${sx > 0 ? 'f' : 'b'}`, pouchFlapGeo, matStrap);
        flap.position.set(0, L.pouchH * 0.44, 0.002 * S);
        pouchGroup.add(flap);

        const snapGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 8);
        const snap = makeMesh(`pouch_snap_${sx > 0 ? 'f' : 'b'}`, snapGeo, matBuckle);
        snap.position.set(0, L.pouchH * 0.22, L.pouchD * 0.50);
        snap.rotation.x = Math.PI * 0.5;
        pouchGroup.add(snap);
        snapGeo.dispose();
    }

    pouchGeo.dispose();
    pouchFlapGeo.dispose();

    // Standard high-fidelity socket setup for accessory integration
    addSocket('attach_root', bodyPivot, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('ammo_draw_fx', bodyPivot, [0.08 * S, 0.35 * S, 0.16 * S], [0, 0, 0], { accepts: ['vfx_spark', 'vfx_trail'] });
    addAutoCollider(bodyPivot, { name: 'col_bandolier_main', type: 'capsule', axis: 'y', parentNode: bodyPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}