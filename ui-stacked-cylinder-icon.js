// Asset: ui_stacked_cylinder_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Stacked Cylinder Database Icon: G2-beveled lathe platters, inter-tier LED bus rings, rear heatsink spine, and orbital telemetry ring.

export const meta = {
    id: 'ui_stacked_cylinder_icon',
    name: 'Stacked Cylinder Database Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'database_storage'],
    sceneTags: ['ui', 'icon', 'database', 'cylinder', 'stack', 'storage', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'emerald_cloud', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        cylinderRadius: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Cluster', values: { colorway: 'saas_cobalt', accentColor: '', tierCount: 3, cylinderRadius: 0.36, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dual Node', values: { colorway: 'emerald_cloud', accentColor: '', tierCount: 2, cylinderRadius: 0.32, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 4-Tier Vault', values: { colorway: 'obsidian_gold', accentColor: '', tierCount: 4, cylinderRadius: 0.42, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', tierCount: 3, cylinderRadius: 0.38, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Emerald Tower', values: { colorway: 'emerald_cloud', accentColor: '#3FB950', tierCount: 4, cylinderRadius: 0.34, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ui_cloud_sync_icon', 'ui_shield_vault_icon', 'ui_analytics_bar_icon', 'ui_server_rack_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'emerald_cloud', 'obsidian_gold'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const cylinderRadius = clamp(options.cylinderRadius, 0.30, 0.44, 0.36);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, cylinderRadius, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { body: '#2F6FD6', metal: '#DCE4EC', plinth: '#252A34', glass: '#8FD3F4', glow: '#00E5FF' },
        emerald_cloud: { body: '#3B8C5A', metal: '#E6F2EC', plinth: '#222D2B', glass: '#A2F0D8', glow: '#3FB950' },
        obsidian_gold: { body: '#3A414A', metal: '#D4A24C', plinth: '#221E1C', glass: '#F5D89A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rCyl = cylinderRadius * S;
    const tierH = 0.175 * S;
    const gapH = 0.052 * S;
    const plinthH = 0.145 * S;
    const collarH = 0.045 * S;
    const stackStartY = plinthH + collarH - 0.012 * S;
    const stackSpanH = tierCount * tierH + (tierCount - 1) * gapH;
    const stackTopY = stackStartY + stackSpanH;
    const stackMidY = stackStartY + stackSpanH * 0.5;

    const L = strictLayout({
        S,
        tierCount,
        rCyl,
        rSpacer: rCyl * 0.80,
        rGlowBand: rCyl * 0.865,
        rFlatCap: rCyl * 0.86,
        rOrbit: rCyl + 0.145 * S,
        tierH,
        gapH,
        plinthW: Math.max(0.76 * S, rCyl * 2.18),
        plinthH,
        plinthD: Math.max(0.68 * S, rCyl * 2.02),
        collarH,
        stackStartY,
        stackSpanH,
        stackTopY,
        stackMidY
    });

    const matBody = makeMat('mat_cyl_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_cyl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_cyl_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cyl_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cyl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cyl_body) matByName.mat_cyl_body.color.set(p.body);
        if (matByName.mat_cyl_metal) matByName.mat_cyl_metal.color.set(p.metal);
        if (matByName.mat_cyl_plinth) matByName.mat_cyl_plinth.color.set(p.plinth);
        if (matByName.mat_cyl_glass) matByName.mat_cyl_glass.color.set(p.glass);
        if (matByName.mat_cyl_glow) {
            matByName.mat_cyl_glow.color.set(g);
            setDayEmissive(matByName.mat_cyl_glow, g, 0.35);
            setNightEmissive(matByName.mat_cyl_glow, g, 1.50);
        }
    });

    // Base plinth + 4 metallic feet
    const plinth = markNamedPart(makeMesh(
        'db_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`db_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // External front telemetry plaque bezel + 512px decal
    const plaqueHousing = markNamedPart(makeMesh(
        'db_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_db_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(54, h * 0.5, 18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`DB-0${tierCount} CLUSTER`, 92, h * 0.40, w - 120);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(92, h * 0.68, w * 0.44, 14);
        ctx2d.fillStyle = '#4B5668';
        ctx2d.fillRect(92 + w * 0.46, h * 0.68, w * 0.24, 14);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('db_plaque_face', plaqueHousing, matPlaque, [0.285 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Stepped mounting collar between plinth and bottom cylinder
    const radialSeg = lodSeg(28, 18);
    const collarProfile = [
        [0, 0],
        [L.rCyl * 0.96, 0],
        [L.rCyl * 0.96, L.collarH * 0.35],
        [L.rCyl * 0.88, L.collarH * 0.85],
        [L.rCyl * 0.84, L.collarH],
        [0, L.collarH]
    ];
    const baseCollar = markNamedPart(makeMesh('db_base_collar', makeLatheProfile(collarProfile, radialSeg), matMetal));
    baseCollar.position.set(0, L.plinthH - 0.010 * S, 0);
    animGroup.add(baseCollar);

    // Reusable G2-beveled watertight cylinder disk profile
    const bevel = 0.026 * S;
    const diskProfile = [
        [0, 0],
        [L.rFlatCap, 0],
        [L.rCyl - bevel * 0.42, bevel * 0.22],
        [L.rCyl, bevel],
        [L.rCyl, L.tierH * 0.42],
        [L.rCyl - 0.008 * S, L.tierH * 0.50],
        [L.rCyl, L.tierH * 0.58],
        [L.rCyl, L.tierH - bevel],
        [L.rCyl - bevel * 0.42, L.tierH - bevel * 0.22],
        [L.rFlatCap, L.tierH],
        [0, L.tierH]
    ];
    const diskGeo = makeLatheProfile(diskProfile, radialSeg);

    const spacerProfile = [
        [0, 0],
        [L.rSpacer, 0],
        [L.rSpacer, L.gapH + 0.026 * S],
        [0, L.gapH + 0.026 * S]
    ];
    const spacerGeo = makeLatheProfile(spacerProfile, lodSeg(22, 14));

    const glowRingProfile = [
        [0, 0],
        [L.rGlowBand, 0],
        [L.rGlowBand + 0.006 * S, L.gapH * 0.25],
        [L.rGlowBand + 0.006 * S, L.gapH * 0.55],
        [L.rGlowBand, L.gapH * 0.80],
        [0, L.gapH * 0.80]
    ];
    const glowRingGeo = makeLatheProfile(glowRingProfile, lodSeg(24, 16));

    const bayGeo = makeRecessedPanel(0.19 * S, 0.068 * S, 0.040 * S, 0.014 * S, 0.022 * S, 0.006 * S);
    const ledPillGeo = makeRoundedBox(0.082 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const clampGeo = makeRoundedBox(0.044 * S, 0.088 * S, 0.092 * S, 0.012 * S, 2, roleProfile.smoothness);
    const rearFinGeo = makeRoundedBox(0.18 * S, 0.028 * S, 0.048 * S, 0.006 * S, 2, 2.4);

    let topDiskMesh = null;
    for (let i = 0; i < L.tierCount; i++) {
        const yBot = L.stackStartY + i * (L.tierH + L.gapH);
        const yMid = yBot + L.tierH * 0.5;

        const disk = markNamedPart(makeMesh(`db_cylinder_tier_${i + 1}`, diskGeo, matBody));
        disk.position.set(0, yBot, 0);
        animGroup.add(disk);
        if (i === L.tierCount - 1) topDiskMesh = disk;

        // Front recessed status bay + glowing LED pill + metal indicator stud
        const bay = makeMesh(`db_tier_${i + 1}_front_bay`, bayGeo, matPlinth);
        bay.position.set(0, yMid, L.rCyl - 0.014 * S);
        animGroup.add(bay);

        const led = makeMesh(`db_tier_${i + 1}_led`, ledPillGeo, matGlow, false);
        led.position.set(-0.024 * S, yMid, L.rCyl + 0.004 * S);
        animGroup.add(led);

        const stud = makeMesh(`db_tier_${i + 1}_stud`, studGeo, matMetal);
        stud.position.set(0.048 * S, yMid, L.rCyl + 0.006 * S);
        animGroup.add(stud);

        // Side metallic grip/latch brackets (±X)
        for (const sx of [-1, 1]) {
            const clampMesh = makeMesh(`db_tier_${i + 1}_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matMetal);
            clampMesh.position.set(sx * (L.rCyl - 0.004 * S), yMid, 0);
            animGroup.add(clampMesh);
        }

        // Rear horizontal heatsink fin (-Z)
        const rearFin = makeMesh(`db_tier_${i + 1}_rear_fin`, rearFinGeo, matMetal);
        rearFin.position.set(0, yMid, -(L.rCyl + 0.008 * S));
        animGroup.add(rearFin);

        // Inter-tier recessed dark spacer + glowing data-bus ring
        if (i < L.tierCount - 1) {
            const spacer = makeMesh(`db_spacer_${i + 1}`, spacerGeo, matPlinth);
            spacer.position.set(0, yBot + L.tierH - 0.013 * S, 0);
            animGroup.add(spacer);

            const glowBand = makeMesh(`db_bus_ring_${i + 1}`, glowRingGeo, matGlow, false);
            glowBand.position.set(0, yBot + L.tierH + L.gapH * 0.10, 0);
            animGroup.add(glowBand);
        }
    }

    diskGeo.dispose();
    spacerGeo.dispose();
    glowRingGeo.dispose();
    bayGeo.dispose();
    ledPillGeo.dispose();
    studGeo.dispose();
    clampGeo.dispose();
    rearFinGeo.dispose();

    // Rear vertical data-bus spine & recessed ventilation module (Back 3/4 detail)
    const rearSpine = markNamedPart(makeMesh(
        'db_rear_bus_spine',
        makeRoundedBox(0.11 * S, L.stackSpanH + 0.02 * S, 0.068 * S, 0.016 * S, 2, roleProfile.smoothness),
        matPlinth
    ));
    rearSpine.position.set(0, L.stackMidY, -(L.rCyl - 0.010 * S));
    animGroup.add(rearSpine);

    const rearVent = makeMesh(
        'db_rear_vent_bay',
        makeRecessedPanel(0.072 * S, L.stackSpanH * 0.72, 0.036 * S, 0.012 * S, 0.018 * S, 0.005 * S),
        matMetal
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.stackMidY, -(L.rCyl + 0.022 * S));
    animGroup.add(rearVent);

    // Top-down detail: circular dial decal + chamfered bezel ring + optical glass dome + spinning core crystal
    const matTopDial = makeCanvasDecal('mat_db_top_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#18202C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx2d.lineWidth = 3;
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.38, cy + Math.sin(ang) * h * 0.38);
            ctx2d.stroke();
        }
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    if (topDiskMesh) {
        const dialDiam = L.rFlatCap * 1.66;
        mountSurfaceDecal('db_top_dial_face', topDiskMesh, matTopDial, [dialDiam, dialDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const topBezelGeo = new THREE.TorusGeometry(L.rFlatCap * 0.84, 0.018 * S, 8, lodSeg(28, 18));
    const topBezel = markNamedPart(makeMesh('db_top_bezel_ring', topBezelGeo, matMetal));
    topBezel.rotation.x = Math.PI * 0.5;
    topBezel.position.set(0, L.stackTopY + 0.008 * S, 0);
    animGroup.add(topBezel);
    topBezelGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rFlatCap * 0.48, lodSeg(20, 12), lodSeg(10, 6), 0, Math.PI * 2, 0, Math.PI * 0.5);
    const topGlassDome = makeMesh('db_top_glass_dome', domeGeo, matGlass, false);
    topGlassDome.position.set(0, L.stackTopY - 0.006 * S, 0);
    animGroup.add(topGlassDome);
    domeGeo.dispose();

    const coreHubProfile = [
        [0, 0],
        [0.085 * S, 0],
        [0.062 * S, 0.036 * S],
        [0, 0.036 * S]
    ];
    const coreHub = makeMesh('db_top_core_hub', makeLatheProfile(coreHubProfile, 16), matMetal);
    coreHub.position.set(0, L.stackTopY - 0.008 * S, 0);
    animGroup.add(coreHub);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stackTopY + 0.068 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    corePivot.add(makeMesh('db_core_crystal', coreGemGeo, matGlow, false));

    // Optional tilted orbital telemetry ring + 2 attached data nodes
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.stackMidY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringTiltGroup = new THREE.Group();
        ringTiltGroup.name = 'db_orbit_ring_tilt';
        ringTiltGroup.rotation.set(Math.PI * 0.5 + 0.34, 0, 0.22);
        ringPivot.add(ringTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, lodSeg(32, 20));
        ringTiltGroup.add(makeMesh('db_orbit_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const nodeGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        const orbA = makeMesh('db_orbit_node_primary', nodeGlowGeo, matGlow, false);
        orbA.position.set(L.rOrbit, 0, 0);
        ringTiltGroup.add(orbA);

        const orbB = makeMesh('db_orbit_node_secondary', makeRoundedBox(0.056 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, 2.5), matMetal);
        orbB.position.set(-L.rOrbit, 0, 0);
        ringTiltGroup.add(orbB);
    }

    addSocket('label_anchor', animGroup, [0, L.stackTopY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_stacked_cylinder_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}