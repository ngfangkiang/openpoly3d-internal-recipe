// Asset: flat_steel_pry_bar | Pack: construction | OpenPoly3D V1.0 Recipe
// Blueprint: Flat steel utility pry bar (crowbar) with bevel-extruded profiles, split-tongue chisel claw, flat scraping end, and high-quality steel/vinyl-grip textures.

export const meta = {
    id: 'flat_steel_pry_bar',
    name: 'Flat Steel Pry Bar',
    pack: 'construction',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'interactive_tool'],
    sceneTags: ['tool', 'pry_bar', 'crowbar', 'melee', 'construction', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.45, max: 0.85, step: 0.05 },
        barWidth: { type: 'number', group: 'proportion', default: 0.045, min: 0.035, max: 0.065, step: 0.005 },
        hasRubberGrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Utility Pry Bar', values: { rarity: 'common', accentColor: '', barLength: 0.62, barWidth: 0.045, hasRubberGrip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tactical Pocket Pry Bar', values: { rarity: 'rare', accentColor: '', barLength: 0.45, barWidth: 0.035, hasRubberGrip: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wrecker Heavy Pry Bar', values: { rarity: 'legendary', accentColor: '', barLength: 0.85, barWidth: 0.060, hasRubberGrip: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Enforcer Hazard Pry Bar', values: { rarity: 'rare', accentColor: '#FF3B6B', barLength: 0.65, barWidth: 0.045, hasRubberGrip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forge Demolition Iron', values: { rarity: 'legendary', accentColor: '#FF9E2C', barLength: 0.75, barWidth: 0.055, hasRubberGrip: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barLength = clamp(options.barLength, 0.45, 0.85, 0.62);
    const barWidth = clamp(options.barWidth, 0.035, 0.065, 0.045);
    const hasRubberGrip = options.hasRubberGrip !== undefined ? Boolean(options.hasRubberGrip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barLength, barWidth, hasRubberGrip, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // Master Palette definition matching 60-30-10 Rule
    const PALETTES = {
        common: { steel: '#525964', trim: '#EEF5FB', grip: '#3A414A', glow: '#00E5FF' },
        rare: { steel: '#B8C4D0', trim: '#C93B4B', grip: '#1A212A', glow: '#FF3B6B' },
        legendary: { steel: '#3A414A', trim: '#D4A24C', grip: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Dynamic strict layout configurations
    const L = strictLayout({
        S,
        totalH: barLength * S,
        widthY: barWidth * S,
        thickX: (barWidth * 0.35) * S,
        gripH: (barLength * 0.38) * S,
        clawH: (barLength * 0.16) * S,
        scraperH: (barLength * 0.12) * S
    });

    // PBR Materials setup
    const matSteel = makeMat('mat_pry_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.55,
        hdrMetalness: 0.85,
        surfaceFinish: 'satin'
    });

    const matTrim = makeMat('mat_pry_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.40,
        metalness: 0.20,
        surfaceFinish: 'matte'
    });

    const matGrip = makeMat('mat_pry_grip', 'primary_surface', {
        color: pal.grip,
        roughness: 0.65,
        metalness: 0.05,
        microKind: 'rubber',
        surfaceFinish: 'matte'
    });

    const matEmissive = makeMat('mat_pry_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.2,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pry_steel) matByName.mat_pry_steel.color.set(p.steel);
        if (matByName.mat_pry_trim) matByName.mat_pry_trim.color.set(p.trim);
        if (matByName.mat_pry_grip) matByName.mat_pry_grip.color.set(p.grip);
        if (matByName.mat_pry_glow) {
            matByName.mat_pry_glow.color.set(g);
            setDayEmissive(matByName.mat_pry_glow, g, 0.2);
            setNightEmissive(matByName.mat_pry_glow, g, 1.5);
        }
    });

    // Main flat shank segment
    const shankH = L.totalH - L.clawH - L.scraperH;
    const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thickX, shankH, L.widthY, 0.008 * S, 2, 2.3));
    const shankMesh = markNamedPart(makeMesh('pry_bar_shank', shankGeo, matSteel));
    // Shank centered along Y around pivot point [0,0,0]
    shankMesh.position.set(0, 0, 0);
    animGroup.add(shankMesh);
    shankGeo.dispose();

    // Ergonomic Rubber Wrap Grip (Structure Optional)
    if (hasRubberGrip) {
        const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thickX + 0.004 * S, L.gripH, L.widthY + 0.004 * S, 0.010 * S, 2, 2.5));
        const gripMesh = markNamedPart(makeMesh('pry_bar_grip_wrap', gripGeo, matGrip));
        gripMesh.position.set(0, -(shankH * 0.15), 0);
        animGroup.add(gripMesh);
        gripGeo.dispose();

        // Warning Strip / Vinyl Stripe on Grip edges
        const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.thickX + 0.005 * S, 0.012 * S, L.widthY + 0.005 * S, 0.002 * S, 2, 2.5));
        for (const dirY of [-1, 1]) {
            const stripe = makeMesh(`grip_stripe_${dirY > 0 ? 'top' : 'bot'}`, stripeGeo, matTrim);
            stripe.position.set(0, -(shankH * 0.15) + dirY * (L.gripH * 0.48), 0);
            animGroup.add(stripe);
        }
        stripeGeo.dispose();
    }

    // Curved Chisel/Pry Claw End (Top End, +Y)
    // Structured bevel extrusion curve transitioning from flat to bent
    const clawPoints = [
        [0, 0.02 * S],
        [L.clawH * 0.35, 0.018 * S],
        [L.clawH * 0.65, -0.015 * S],
        [L.clawH * 0.82, -0.048 * S],
        [L.clawH * 0.95, -0.095 * S],
        [L.clawH * 1.0, -0.115 * S],
        [L.clawH * 0.98, -0.125 * S],
        [L.clawH * 0.85, -0.105 * S],
        [L.clawH * 0.60, -0.032 * S],
        [0, -0.02 * S]
    ];
    // Extruded along X axis
    const clawLeftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPoints, L.widthY * 0.44, 0.004 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const clawRightGeo = clawLeftGeo.clone();

    // Pivot left and right claw pieces slightly to form the central pry notch
    const clawL = markNamedPart(makeMesh('pry_claw_left', clawLeftGeo, matSteel));
    clawL.position.set(-(L.thickX * 0.42), shankH * 0.5, L.widthY * 0.03);
    clawL.rotation.set(0, -0.05, 0); // Subtle V-shape split
    animGroup.add(clawL);

    const clawR = markNamedPart(makeMesh('pry_claw_right', clawRightGeo, matSteel));
    clawR.position.set(L.thickX * 0.42, shankH * 0.5, -L.widthY * 0.03);
    clawR.rotation.set(0, 0.05, 0);
    animGroup.add(clawR);

    clawLeftGeo.dispose();
    clawRightGeo.dispose();

    // Flat angled scraping blade (Bottom End, -Y)
    const scraperPoints = [
        [0, -L.widthY * 0.5],
        [0.015 * S, -L.widthY * 0.5],
        [L.scraperH * 0.8, -L.widthY * 0.58],
        [L.scraperH, -L.widthY * 0.72],
        [L.scraperH, -L.widthY * 0.74], // Sharp tip
        [L.scraperH * 0.75, -L.widthY * 0.52],
        [0, -L.widthY * 0.5]
    ];
    const scraperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scraperPoints, L.thickX, 0.003 * S, {
        axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2
    }));
    const scraper = markNamedPart(makeMesh('pry_scraper_edge', scraperGeo, matSteel));
    scraper.position.set(0, -(shankH * 0.5), 0);
    animGroup.add(scraper);
    scraperGeo.dispose();

    // Hexagonal teardrop nail-puller slot (Fitted in upper shank below claw curve)
    const teardropPoints = [];
    const segs = 16;
    const tearR = 0.014 * S;
    for (let i = 0; i <= segs; i++) {
        const theta = (i / segs) * Math.PI * 1.4 + Math.PI * 0.3;
        teardropPoints.push([Math.cos(theta) * tearR, Math.sin(theta) * tearR]);
    }
    teardropPoints.push([0, tearR * 2.2]); // Pointy end of teardrop nail puller

    const pullerHoleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(teardropPoints, L.thickX * 1.15, 0.002 * S, {
        axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const pullerHole = markNamedPart(makeMesh('nail_puller_insert', pullerHoleGeo, matTrim));
    pullerHole.position.set(0, shankH * 0.38, 0);
    animGroup.add(pullerHole);
    pullerHoleGeo.dispose();

    // Decal branding / hazard stripes via mountSurfaceDecal
    const decalMat = makeCanvasDecal('mat_pry_decal', (ctx, w, h) => {
        // High visibility hazard caution stripes
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1A212A';
        ctx.lineWidth = 14;
        const spacing = 48;
        for (let x = -w; x < w * 2; x += spacing) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + spacing, 0);
            ctx.lineTo(x + spacing - 32, h);
            ctx.lineTo(x - 32, h);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.5, metalness: 0.1 });
    
    mountSurfaceDecal('pry_shank_hazard_decal', shankMesh, decalMat, [0.06 * S, 0.16 * S], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Core Indicator / Rivet Gem for Status / Night-glow
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, shankH * 0.22, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.002 * S, bobHz: 1.0 }
    }));
    const coreGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.015 * S, 6)));
    coreGlowGeo.rotateX(Math.PI / 2);
    corePivot.add(makeMesh('pry_glow_indicator', coreGlowGeo, matEmissive, false));
    coreGlowGeo.dispose();

    // Structured Sockets setup
    addSocket('grip', animGroup, [0, -(shankH * 0.15), 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -(shankH * 0.35), 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, shankH * 0.5 + L.clawH, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_impact'] });

    // Rigging metrics and auto-colliders
    addAutoCollider(animGroup, { name: 'col_pry_bar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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