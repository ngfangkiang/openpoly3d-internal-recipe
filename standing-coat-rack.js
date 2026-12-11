// Asset: standing_coat_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted bentwood & brass standing coat rack with turned spindle, tiered hooks, umbrella ring, and entryway props.
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'standing_coat_rack',
    name: 'Standing Coat Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coat_hanger', 'umbrella_holder', 'hallway_storage'],
    sceneTags: ['coat_rack', 'furniture', 'interior', 'hallway', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'atelier_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackHeight: { type: 'number', group: 'proportion', default: 1.78, min: 1.60, max: 1.95, step: 0.05 },
        hookCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasUmbrellaRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Brass Hero', values: { colorway: 'walnut_brass', accentColor: '', rackHeight: 1.78, hookCount: 6, hasUmbrellaRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Stand', values: { colorway: 'nordic_oak', accentColor: '', rackHeight: 1.60, hookCount: 4, hasUmbrellaRing: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Atelier 8-Hook', values: { colorway: 'atelier_ebony', accentColor: '', rackHeight: 1.95, hookCount: 8, hasUmbrellaRing: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Entryway Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', rackHeight: 1.80, hookCount: 6, hasUmbrellaRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal 8-Hook Oak', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', rackHeight: 1.70, hookCount: 8, hasUmbrellaRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['entryway_shoe_bench', 'hallway_console_table', 'ceramic_umbrella_stand', 'wall_mirror_brass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'atelier_ebony'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackHeight = clamp(options.rackHeight, 1.60, 1.95, 1.78);
    const rawHooks = clampInt(options.hookCount, 4, 8, 6);
    const hookCount = rawHooks % 2 === 0 ? rawHooks : rawHooks - 1;
    const hasUmbrellaRing = options.hasUmbrellaRing !== undefined ? Boolean(options.hasUmbrellaRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackHeight, hookCount, hasUmbrellaRing, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7A4F2B', woodDark: '#56361D', metal: '#D4A24C', stone: '#3E434C', cloth: '#C93B4B', scarf: '#3B6E5C', leather: '#5A3A22', umbrella: '#2F5586', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D4B284', woodDark: '#B18B5B', metal: '#B8C4D0', stone: '#D9D4CA', cloth: '#3B8C5A', scarf: '#D48A45', leather: '#7B5436', umbrella: '#4D6A88', glow: '#FFF2A6' },
        atelier_ebony: { wood: '#383B42', woodDark: '#25282E', metal: '#C99B4E', stone: '#2B2F36', cloth: '#8B3446', scarf: '#48607A', leather: '#4B3325', umbrella: '#5E3B56', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rackH: rackHeight * S,
        baseR: 0.255 * S,
        footH: 0.026 * S,
        hubY: 0.24 * S,
        trayY: 0.072 * S,
        trayR: 0.172 * S,
        ringY: 0.64 * S,
        ringR: 0.168 * S,
        rShaftBase: 0.044 * S,
        rShaftMid: 0.030 * S,
        rShaftTop: 0.026 * S,
        lowerHookY: (rackHeight - 0.44) * S,
        upperHookY: (rackHeight - 0.18) * S,
        finialBaseY: (rackHeight - 0.085) * S,
        hookCount,
        lowerHookCount: Math.max(3, Math.floor(hookCount / 2)),
        hasUmbrellaRing
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matHat = makeMat('mat_rack_hat', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matScarf = makeMat('mat_rack_scarf', 'cloth_accent', {
        color: pal.scarf, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_rack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'leather'
    });
    const matUmbrella = makeMat('mat_rack_umbrella', 'cloth_accent', {
        color: pal.umbrella, roughness: 0.62, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_rack_finial_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_rack_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1E14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = Math.max(4, Math.floor(h * 0.06));
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F6E2B3';
        ctx.font = `700 ${Math.floor(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.39, w - 32);
        ctx.font = `600 ${Math.floor(h * 0.22)}px sans-serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('NO. 04', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
        if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
        if (matByName.mat_rack_hat) matByName.mat_rack_hat.color.set(p.cloth);
        if (matByName.mat_rack_scarf) matByName.mat_rack_scarf.color.set(p.scarf);
        if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
        if (matByName.mat_rack_umbrella) matByName.mat_rack_umbrella.color.set(p.umbrella);
        if (matByName.mat_rack_finial_glow) {
            matByName.mat_rack_finial_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_finial_glow, g, 0.15);
            setNightEmissive(matByName.mat_rack_finial_glow, g, 1.45);
        }
    });

    // 1. Primary Turned Spindle Column
    const shaftPts = [
        [0, L.trayY - 0.012 * S],
        [L.rShaftBase * 1.18, L.trayY - 0.012 * S],
        [L.rShaftBase * 1.24, L.trayY + 0.03 * S],
        [L.rShaftBase * 0.96, L.hubY - 0.045 * S],
        [L.rShaftBase * 1.28, L.hubY],
        [L.rShaftBase * 0.94, L.hubY + 0.055 * S],
        [L.rShaftMid * 1.06, L.ringY - 0.05 * S],
        [L.rShaftMid * 1.35, L.ringY],
        [L.rShaftMid * 0.96, L.ringY + 0.05 * S],
        [L.rShaftMid * 0.92, L.lowerHookY - 0.05 * S],
        [L.rShaftMid * 1.28, L.lowerHookY],
        [L.rShaftMid * 0.88, L.lowerHookY + 0.055 * S],
        [L.rShaftTop * 0.94, L.upperHookY - 0.06 * S],
        [L.rShaftTop * 1.42, L.upperHookY],
        [L.rShaftTop * 1.12, L.upperHookY + 0.05 * S],
        [L.rShaftTop * 0.86, L.finialBaseY],
        [0, L.finialBaseY]
    ];
    const shaftMesh = markNamedPart(makeMesh('coat_rack_column', makeLatheProfile(shaftPts, 16), matWood));
    animGroup.add(shaftMesh);

    // Brass decorative collar bands along the column
    const collarSpecs = [
        { name: 'collar_base_hub', y: L.hubY + 0.045 * S, r: L.rShaftBase * 1.08, h: 0.022 * S },
        { name: 'collar_mid_ring', y: L.ringY, r: L.rShaftMid * 1.48, h: 0.030 * S },
        { name: 'collar_lower_hooks', y: L.lowerHookY, r: L.rShaftMid * 1.42, h: 0.034 * S },
        { name: 'collar_upper_crown', y: L.upperHookY, r: L.rShaftTop * 1.56, h: 0.042 * S }
    ];
    for (const c of collarSpecs) {
        const cGeo = makeLatheProfile([
            [0, -c.h * 0.5],
            [c.r * 0.92, -c.h * 0.5],
            [c.r, -c.h * 0.25],
            [c.r, c.h * 0.25],
            [c.r * 0.92, c.h * 0.5],
            [0, c.h * 0.5]
        ], 14);
        const collar = makeMesh(`coat_rack_${c.name}`, cGeo, matMetal);
        collar.position.set(0, c.y, 0);
        animGroup.add(collar);
    }

    // Front brass maker's plaque on the base hub
    const plaqueMesh = markNamedPart(makeMesh(
        'coat_rack_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matMetal
    ));
    plaqueMesh.position.set(0, L.hubY, L.rShaftBase * 1.24 + 0.004 * S);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('coat_rack_plaque_decal', plaqueMesh, matBadgeDecal, [0.058 * S, 0.026 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Sculpted Finial Night-Light Crown
    const finialGroup = markNamedPart(makeGroup('coat_rack_finial_crown'));
    const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.18, 0],
        [L.rShaftTop * 1.32, 0.016 * S],
        [L.rShaftTop * 0.98, 0.028 * S],
        [0, 0.028 * S]
    ], 14);
    const finialCup = makeMesh('coat_rack_finial_cup', cupGeo, matMetal);
    finialCup.position.set(0, L.finialBaseY - 0.006 * S, 0);
    const orbGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0.006 * S],
        [0.028 * S, 0.022 * S],
        [0.023 * S, 0.040 * S],
        [0.012 * S, 0.050 * S],
        [0, 0.052 * S]
    ], 14);
    const finialOrb = makeMesh('coat_rack_finial_orb', orbGeo, matGlow, false);
    finialOrb.position.set(0, L.finialBaseY + 0.016 * S, 0);
    const capGeo = makeLatheProfile([
        [0, 0],
        [0.019 * S, 0.002 * S],
        [0.014 * S, 0.014 * S],
        [0.006 * S, 0.024 * S],
        [0, 0.027 * S]
    ], 12);
    const finialCap = makeMesh('coat_rack_finial_cap', capGeo, matMetal);
    finialCap.position.set(0, L.finialBaseY + 0.062 * S, 0);
    finialGroup.add(finialCup, finialOrb, finialCap);
    animGroup.add(finialGroup);

    // 3. Four Splayed Bentwood Legs + Turned Brass/Stone Feet + Cross Stretchers
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.024 * S, 0.010 * S],
        [0.020 * S, L.footH],
        [0, L.footH]
    ], 12);
    const footCollarGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.020 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 12);

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legTags = ['fl', 'bl', 'br', 'fr'];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const tag = legTags[i];
        const cosA = Math.cos(ang), sinA = Math.sin(ang);

        const fx = cosA * L.baseR;
        const fz = sinA * L.baseR;
        const foot = makeMesh(`coat_rack_foot_${tag}`, footPadGeo, matStone);
        foot.position.set(fx, 0, fz);
        const footRim = makeMesh(`coat_rack_foot_ferrule_${tag}`, footCollarGeo, matMetal);
        footRim.position.set(fx, 0.010 * S, fz);
        animGroup.add(foot, footRim);

        const legPts = [
            [cosA * (L.rShaftBase * 0.55), L.hubY + 0.010 * S, sinA * (L.rShaftBase * 0.55)],
            [cosA * (L.baseR * 0.42), L.hubY - 0.015 * S, sinA * (L.baseR * 0.42)],
            [cosA * (L.baseR * 0.74), L.hubY * 0.58, sinA * (L.baseR * 0.74)],
            [cosA * (L.baseR * 0.94), L.footH + 0.048 * S, sinA * (L.baseR * 0.94)],
            [fx, L.footH - 0.006 * S, fz]
        ];
        const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.021 * S, 0.019 * S, 0.017 * S, 0.015 * S], 14, 10);
        const legMesh = markNamedPart(makeMesh(`coat_rack_leg_${tag}`, legGeo, matWood));
        animGroup.add(legMesh);

        // Lower horizontal tie-strut from column base to leg arch
        makeStrutBetween(
            `coat_rack_stretcher_${tag}`,
            [cosA * (L.rShaftBase * 0.65), L.trayY, sinA * (L.rShaftBase * 0.65)],
            [cosA * (L.baseR * 0.82), L.trayY + 0.010 * S, sinA * (L.baseR * 0.82)],
            0.011 * S,
            matMetal,
            { parent: animGroup, embed: 0.014 * S }
        );
    }
    footPadGeo.dispose();
    footCollarGeo.dispose();

    // 4. Umbrella Retainer Ring, Drip Tray & Folded Umbrella (Structure Knob)
    if (hasUmbrellaRing) {
        const trayPts = [
            [0, 0],
            [L.trayR * 0.92, 0],
            [L.trayR, 0.012 * S],
            [L.trayR, 0.036 * S],
            [L.trayR - 0.014 * S, 0.038 * S],
            [L.trayR - 0.018 * S, 0.016 * S],
            [L.rShaftBase * 1.15, 0.014 * S],
            [0, 0.014 * S]
        ];
        const dripTray = markNamedPart(makeMesh('coat_rack_drip_tray', makeLatheProfile(trayPts, 20), matStone));
        dripTray.position.set(0, L.trayY - 0.010 * S, 0);
        const trayBrassRim = makeMesh('coat_rack_tray_rim', makeLatheProfile([
            [0, 0],
            [L.trayR + 0.005 * S, 0],
            [L.trayR + 0.005 * S, 0.012 * S],
            [L.trayR - 0.008 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 20), matMetal);
        trayBrassRim.position.set(0, L.trayY + 0.022 * S, 0);
        animGroup.add(dripTray, trayBrassRim);

        // Circular retainer ring via closed tapered tube
        const ringPts = [];
        const ringSegs = 20;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.ringR, L.ringY, Math.sin(a) * L.ringR]);
        }
        const ringMesh = markNamedPart(makeMesh(
            'coat_rack_umbrella_ring',
            makeTaperedTube(ringPts, 0.012 * S, 28, 8, { closed: true }),
            matWoodDark
        ));
        animGroup.add(ringMesh);

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
            makeStrutBetween(
                `coat_rack_ring_spoke_${i + 1}`,
                [Math.cos(a) * (L.rShaftMid * 0.8), L.ringY, Math.sin(a) * (L.rShaftMid * 0.8)],
                [Math.cos(a) * L.ringR, L.ringY, Math.sin(a) * L.ringR],
                0.008 * S,
                matMetal,
                { parent: animGroup, embed: 0.010 * S }
            );
        }

        // Folded classic umbrella resting inside drip tray & leaning against retainer ring
        const umbGroup = markNamedPart(makeGroup('coat_rack_umbrella_prop'));
        umbGroup.position.set(-0.095 * S, L.trayY + 0.012 * S, 0.068 * S);
        umbGroup.rotation.set(0.06, -0.45, -0.09);

        const umbTip = makeMesh('umbrella_ferrule_tip', makeLatheProfile([
            [0, 0], [0.006 * S, 0.004 * S], [0.009 * S, 0.065 * S], [0, 0.065 * S]
        ], 10), matMetal);
        const umbCanopy = makeMesh('umbrella_folded_canopy', makeLatheProfile([
            [0, 0.055 * S],
            [0.012 * S, 0.065 * S],
            [0.026 * S, 0.24 * S],
            [0.032 * S, 0.44 * S],
            [0.024 * S, 0.58 * S],
            [0.012 * S, 0.62 * S],
            [0, 0.62 * S]
        ], 12), matUmbrella);
        const umbStrap = makeMesh('umbrella_tie_strap', makeLatheProfile([
            [0, 0.36 * S], [0.033 * S, 0.36 * S], [0.034 * S, 0.395 * S], [0, 0.395 * S]
        ], 12), matLeather);
        const umbShaft = makeMesh('umbrella_upper_shaft', makeLatheProfile([
            [0, 0.60 * S], [0.008 * S, 0.60 * S], [0.008 * S, 0.72 * S], [0, 0.72 * S]
        ], 8), matMetal);
        const umbHandlePts = [
            [0, 0.705 * S, 0],
            [0, 0.785 * S, 0],
            [0.026 * S, 0.818 * S, 0],
            [0.058 * S, 0.805 * S, 0],
            [0.068 * S, 0.765 * S, 0]
        ];
        const umbHandle = makeMesh('umbrella_j_handle', makeTaperedTube(umbHandlePts, 0.011 * S, 12, 8), matWoodDark);
        umbGroup.add(umbTip, umbCanopy, umbStrap, umbShaft, umbHandle);
        animGroup.add(umbGroup);
    } else {
        // Minimal turned walnut base plinth boss when umbrella ring is omitted
        const baseBoss = markNamedPart(makeMesh('coat_rack_base_boss', makeLatheProfile([
            [0, 0],
            [0.095 * S, 0],
            [0.088 * S, 0.024 * S],
            [0.056 * S, 0.042 * S],
            [0, 0.042 * S]
        ], 16), matWoodDark));
        baseBoss.position.set(0, L.trayY - 0.014 * S, 0);
        animGroup.add(baseBoss);
    }

    // 5. Upper Primary Bentwood Coat Hooks + Ball Knobs
    const knobGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    const escGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.013 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const upperHookTips = [];

    for (let i = 0; i < L.hookCount; i++) {
        const ang = (i / L.hookCount) * Math.PI * 2 + Math.PI * 0.16;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);

        const esc = makeMesh(`coat_rack_hook_esc_${i + 1}`, escGeo, matMetal);
        esc.position.set(cosA * (L.rShaftTop * 1.38), L.upperHookY, sinA * (L.rShaftTop * 1.38));
        esc.rotation.set(0, -ang, -Math.PI * 0.5);
        animGroup.add(esc);

        const hPts = [
            [cosA * (L.rShaftTop * 0.65), L.upperHookY, sinA * (L.rShaftTop * 0.65)],
            [cosA * (0.068 * S), L.upperHookY - 0.012 * S, sinA * (0.068 * S)],
            [cosA * (0.125 * S), L.upperHookY + 0.022 * S, sinA * (0.125 * S)],
            [cosA * (0.162 * S), L.upperHookY + 0.082 * S, sinA * (0.162 * S)],
            [cosA * (0.178 * S), L.upperHookY + 0.118 * S, sinA * (0.178 * S)]
        ];
        const hookMesh = markNamedPart(makeMesh(
            `coat_rack_upper_hook_${i + 1}`,
            makeTaperedTube(hPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.0095 * S, 0.009 * S], 12, 8),
            matMetal
        ));
        const tipPos = hPts[hPts.length - 1];
        const knob = makeMesh(`coat_rack_upper_knob_${i + 1}`, knobGeo, matWoodDark);
        knob.position.set(tipPos[0], tipPos[1], tipPos[2]);
        animGroup.add(hookMesh, knob);
        upperHookTips.push({ pos: tipPos, ang });
    }

    // 6. Lower Staggered Bag & Scarf Hooks
    const lowKnobGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const lowerHookTips = [];
    for (let i = 0; i < L.lowerHookCount; i++) {
        const ang = (i / L.lowerHookCount) * Math.PI * 2 + Math.PI * 0.50;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const lPts = [
            [cosA * (L.rShaftMid * 0.70), L.lowerHookY, sinA * (L.rShaftMid * 0.70)],
            [cosA * (0.065 * S), L.lowerHookY - 0.010 * S, sinA * (0.065 * S)],
            [cosA * (0.105 * S), L.lowerHookY + 0.014 * S, sinA * (0.105 * S)],
            [cosA * (0.118 * S), L.lowerHookY + 0.044 * S, sinA * (0.118 * S)]
        ];
        const lHook = makeMesh(
            `coat_rack_lower_hook_${i + 1}`,
            makeTaperedTube(lPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.0075 * S], 10, 8),
            matMetal
        );
        const lTip = lPts[lPts.length - 1];
        const lKnob = makeMesh(`coat_rack_lower_knob_${i + 1}`, lowKnobGeo, matWoodDark);
        lKnob.position.set(lTip[0], lTip[1], lTip[2]);
        animGroup.add(lHook, lKnob);
        lowerHookTips.push({ pos: lTip, ang });
    }
    knobGeo.dispose();
    escGeo.dispose();
    lowKnobGeo.dispose();

    // 7. Hero Asymmetric Storytelling Props (Tilted Hat + Draped Cozy Scarf when hookCount >= 6)
    if (L.hookCount >= 6 && upperHookTips.length > 0) {
        const hAnchor = upperHookTips[0];
        const hatGroup = markNamedPart(makeGroup('coat_rack_fedora_hat'));
        hatGroup.position.set(hAnchor.pos[0] + 0.012 * S, hAnchor.pos[1] - 0.006 * S, hAnchor.pos[2] + 0.008 * S);
        hatGroup.rotation.set(0.42, hAnchor.ang - 0.35, -0.58);

        const hatBodyGeo = makeLatheProfile([
            [0, 0.095 * S],
            [0.062 * S, 0.098 * S],
            [0.078 * S, 0.082 * S],
            [0.088 * S, 0.012 * S],
            [0.148 * S, 0.002 * S],
            [0.156 * S, 0.010 * S],
            [0.146 * S, 0.016 * S],
            [0.084 * S, 0.018 * S],
            [0.072 * S, 0.086 * S],
            [0, 0.084 * S]
        ], 18);
        const hatBody = makeMesh('fedora_hat_body', hatBodyGeo, matHat);
        const hatBand = makeMesh('fedora_hat_band', makeLatheProfile([
            [0, 0.016 * S],
            [0.091 * S, 0.016 * S],
            [0.088 * S, 0.040 * S],
            [0, 0.040 * S]
        ], 18), matLeather);
        const hatPin = makeMesh('fedora_brass_pin', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matMetal);
        hatPin.position.set(0.089 * S, 0.028 * S, 0.010 * S);
        hatPin.rotation.y = Math.PI * 0.5;
        hatGroup.add(hatBody, hatBand, hatPin);
        animGroup.add(hatGroup);

        // Draped wool scarf on a rear-side lower hook for 360-degree visual interest
        const sAnchor = lowerHookTips[Math.min(1, lowerHookTips.length - 1)];
        const sCos = Math.cos(sAnchor.ang), sSin = Math.sin(sAnchor.ang);
        const tX = -sSin, tZ = sCos;
        const sx = sAnchor.pos[0], sy = sAnchor.pos[1], sz = sAnchor.pos[2];

        const scarfLoopPts = [
            [sx + tX * 0.036 * S + sCos * 0.008 * S, sy - 0.14 * S, sz + tZ * 0.036 * S + sSin * 0.008 * S],
            [sx + tX * 0.024 * S + sCos * 0.006 * S, sy - 0.02 * S, sz + tZ * 0.024 * S + sSin * 0.006 * S],
            [sx - sCos * 0.004 * S, sy + 0.018 * S, sz - sSin * 0.004 * S],
            [sx - tX * 0.024 * S + sCos * 0.008 * S, sy - 0.02 * S, sz - tZ * 0.024 * S + sSin * 0.008 * S],
            [sx - tX * 0.038 * S + sCos * 0.018 * S, sy - 0.24 * S, sz - tZ * 0.038 * S + sSin * 0.018 * S],
            [sx - tX * 0.044 * S + sCos * 0.026 * S, sy - 0.42 * S, sz - tZ * 0.044 * S + sSin * 0.026 * S]
        ];
        const scarfMain = markNamedPart(makeMesh(
            'coat_rack_draped_scarf',
            makeTaperedTube(scarfLoopPts, [0.028 * S, 0.024 * S, 0.022 * S, 0.025 * S, 0.030 * S, 0.032 * S], 18, 8, {
                profile: 'ribbon', aspect: 0.30, normalHint: [sCos, 0, sSin]
            }),
            matScarf
        ));
        const scarfTail2Pts = [
            [sx + tX * 0.036 * S + sCos * 0.008 * S, sy - 0.12 * S, sz + tZ * 0.036 * S + sSin * 0.008 * S],
            [sx + tX * 0.046 * S + sCos * 0.016 * S, sy - 0.26 * S, sz + tZ * 0.046 * S + sSin * 0.016 * S],
            [sx + tX * 0.052 * S + sCos * 0.022 * S, sy - 0.35 * S, sz + tZ * 0.052 * S + sSin * 0.022 * S]
        ];
        const scarfTail2 = makeMesh(
            'coat_rack_scarf_short_tail',
            makeTaperedTube(scarfTail2Pts, [0.028 * S, 0.030 * S, 0.031 * S], 10, 8, {
                profile: 'ribbon', aspect: 0.30, normalHint: [sCos, 0, sSin]
            }),
            matScarf
        );
        // Decorative leather/brass cuff band holding scarf folds gently
        const scarfBand = makeMesh(
            'coat_rack_scarf_band',
            makeRoundedBox(0.052 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5),
            matLeather
        );
        scarfBand.position.set(
            sx + sCos * 0.010 * S,
            sy - 0.065 * S,
            sz + sSin * 0.010 * S
        );
        scarfBand.rotation.set(0, -sAnchor.ang + (rand() - 0.5) * 0.05, 0);
        animGroup.add(scarfMain, scarfTail2, scarfBand);
    }

    // 8. Standard Blind-Plug Sockets & Analytical Physics Colliders
    addSocket('top_stack', animGroup, [0, L.rackH, 0], [0, 0, 0], { accepts: ['hat', 'prop_small'] });
    const slotLimit = Math.min(4, upperHookTips.length);
    for (let i = 0; i < slotLimit; i++) {
        const tip = upperHookTips[i];
        addSocket(`slot_${i + 1}`, animGroup, tip.pos, [0, tip.ang, 0], {
            accepts: ['hat', 'cape_gear', 'backpack', 'prop_small']
        });
    }
    addSocket('interior_socket', animGroup, [0.09 * S, L.trayY + 0.016 * S, 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_rack_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.hubY * 0.55, 0],
        halfExtents: [L.baseR * 0.92, L.hubY * 0.55, L.baseR * 0.92],
        layer: 'prop'
    });
    addCollider({
        name: 'col_rack_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.rackH * 0.52, 0],
        radius: 0.18 * S,
        height: L.rackH * 0.92,
        axis: 'y',
        layer: 'prop'
    });
    addAutoCollider(animGroup, { name: 'col_rack_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}