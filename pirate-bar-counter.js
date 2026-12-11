// Asset: pirate_bar_counter | Pack: interior | OpenPoly3D V1.0 Recipe
// Pirate Tavern Bar Counter with outward-swinging rear service doors, sliding till drawer, overhead lantern rack & rum keg.
export const meta = {
    id: 'pirate_bar_counter',
    name: 'Pirate Bar Counter',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pirate', 'tavern', 'bar', 'counter', 'furniture', 'nautical', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caribbean_oak', options: ['caribbean_oak', 'blackbeard_charred', 'driftwood_rum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Caribbean Oak Tavern Bar', values: { colorway: 'caribbean_oak', accentColor: '', widthSpan: 2.10, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Galley Counter', values: { colorway: 'driftwood_rum', accentColor: '', widthSpan: 1.70, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Captain Hall Open Bar', values: { colorway: 'blackbeard_charred', accentColor: '', widthSpan: 2.50, hasOverheadRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Rum Service', values: { colorway: 'caribbean_oak', accentColor: '#FF9E2C', widthSpan: 2.10, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Deck Driftwood Bar', values: { colorway: 'driftwood_rum', accentColor: '#00E5FF', widthSpan: 2.30, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_bar_stool', 'pirate_rum_barrel_rack', 'pirate_tavern_table', 'pirate_hanging_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caribbean_oak', 'blackbeard_charred', 'driftwood_rum'], 'caribbean_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        caribbean_oak: {
            wood: '#8E5A32', darkWood: '#5A361C', iron: '#353B44', brass: '#D4A24C',
            rope: '#C9AE7E', bottle: '#2A7B52', bottleAlt: '#B85A24', foam: '#FFF4DE', glow: '#FF9E2C'
        },
        blackbeard_charred: {
            wood: '#4B3A32', darkWood: '#2E231F', iron: '#2A2F38', brass: '#C8963E',
            rope: '#A9926E', bottle: '#8C2A3B', bottleAlt: '#2C6A7A', foam: '#F5E9D3', glow: '#FF7B29'
        },
        driftwood_rum: {
            wood: '#A68C70', darkWood: '#6E5A46', iron: '#434B56', brass: '#CFA65B',
            rope: '#DDD0B4', bottle: '#2F8A7B', bottleAlt: '#C97C32', foam: '#FFF8EB', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.caribbean_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterH = 1.06 * S;
    const counterD = 0.78 * S;
    const plinthH = 0.10 * S;
    const topThick = 0.075 * S;
    const bodyW = counterW - 0.14 * S;
    const bodyD = counterD - 0.18 * S;
    const bodyH = counterH - plinthH - topThick;
    const cabW = bodyW * 0.72;
    const cabH = bodyH * 0.62;
    const drawerW = bodyW * 0.44;
    const drawerH = bodyH * 0.20;
    const drawerD = bodyD * 0.74;

    const L = strictLayout({
        S, counterW, counterH, counterD, plinthH, topThick,
        bodyW, bodyD, bodyH, bodyCenterY: plinthH + bodyH * 0.5,
        frontFaceZ: bodyD * 0.5, rearFaceZ: -bodyD * 0.5,
        footRailY: 0.20 * S, footRailZ: bodyD * 0.5 + 0.115 * S, rFootRail: 0.020 * S,
        cabW, cabH, cabCenterY: plinthH + cabH * 0.5 + 0.025 * S,
        doorW: cabW * 0.485, doorH: cabH - 0.025 * S, doorThick: 0.028 * S,
        drawerW, drawerH, drawerD, drawerY: plinthH + bodyH - drawerH * 0.5 - 0.032 * S,
        drawerStroke: 0.28 * S,
        rackH: 1.04 * S, postW: 0.088 * S,
        rKegMid: 0.155 * S, rKegEnd: 0.125 * S, kegLen: 0.36 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_bar_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matDarkWood = makeMat('mat_bar_wood_dark', 'wood_natural', { color: pal.darkWood, roughness: 0.80, metalness: 0.02 });
    const matIron = makeMat('mat_bar_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85 });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_bar_rope', 'cloth_accent', { color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#AEE4F8', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.38,
        side: THREE.FrontSide, depthWrite: false
    });
    const matBottle = makeMat('mat_bar_bottle', 'primary_surface', { color: pal.bottle, roughness: 0.12, metalness: 0.08 });
    const matBottleAlt = makeMat('mat_bar_bottle_alt', 'secondary_trim', { color: pal.bottleAlt, roughness: 0.14, metalness: 0.06 });
    const matFoam = makeMat('mat_bar_foam', 'secondary_trim', { color: pal.foam, roughness: 0.86, metalness: 0.0 });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bar_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2212';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#8E5A32';
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.38);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-66, 26); ctx.lineTo(66, -26); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(66, 26); ctx.lineTo(-66, -26); ctx.stroke();
        ctx.fillStyle = '#FFF3D6';
        ctx.beginPath(); ctx.arc(0, -4, 28, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(-16, 12, 32, 18);
        ctx.fillStyle = '#3B2212';
        ctx.beginPath(); ctx.arc(-10, -4, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(10, -4, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(-7, 18, 4, 10); ctx.fillRect(3, 18, 4, 10);
        ctx.restore();
        ctx.fillStyle = '#F2C96B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('THE SALTY KRAKEN', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caribbean_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_bar_wood_dark) matByName.mat_bar_wood_dark.color.set(p.darkWood);
        if (matByName.mat_bar_iron) matByName.mat_bar_iron.color.set(p.iron);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.brass);
        if (matByName.mat_bar_rope) matByName.mat_bar_rope.color.set(p.rope);
        if (matByName.mat_bar_bottle) matByName.mat_bar_bottle.color.set(p.bottle);
        if (matByName.mat_bar_bottle_alt) matByName.mat_bar_bottle_alt.color.set(p.bottleAlt);
        if (matByName.mat_bar_foam) matByName.mat_bar_foam.color.set(p.foam);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.30);
            setNightEmissive(matByName.mat_bar_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('bar_base_group');
    animGroup.add(baseGroup);

    // 1. Floor Plinth & Main Carcass
    const plinth = markNamedPart(makeMesh('bar_plinth', makeRoundedBox(L.bodyW + 0.05 * S, L.plinthH, L.bodyD + 0.05 * S, 0.012 * S, 2, L.smooth), matDarkWood));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const coreBody = markNamedPart(makeMesh('bar_body_core', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, 2, L.smooth), matWood));
    coreBody.position.set(0, L.bodyCenterY, 0);
    baseGroup.add(coreBody);

    // 2. Front Wainscoting Bays (+Z) & Heavy Corner Pilasters
    const bayCount = 3;
    const baySpan = (L.bodyW - 0.16 * S) / bayCount;
    let centerBayMesh = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = -L.bodyW * 0.5 + 0.08 * S + baySpan * (i + 0.5);
        const bay = makeMesh(
            `bar_front_bay_${i + 1}`,
            makeRecessedPanel(baySpan - 0.055 * S, L.bodyH - 0.10 * S, 0.044 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
            matDarkWood
        );
        bay.position.set(bx, L.bodyCenterY, L.frontFaceZ + 0.010 * S);
        baseGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH + 0.012 * S, 0.068 * S, 0.010 * S, 2, L.smooth));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.080 * S, 0.042 * S, 0.080 * S, 0.006 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 7, 5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.bodyW * 0.5 - 0.012 * S);
            const pz = sz * (L.bodyD * 0.5 - 0.012 * S);
            const pil = makeMesh(`bar_pilaster_${tag}`, pilasterGeo, matDarkWood);
            pil.position.set(px, L.bodyCenterY, pz);
            baseGroup.add(pil);
            for (const ry of [L.plinthH + 0.08 * S, L.plinthH + L.bodyH - 0.08 * S]) {
                const strap = makeMesh(`bar_corner_strap_${tag}_${ry > 0.5 * S ? 't' : 'b'}`, strapGeo, matIron);
                strap.position.set(px, ry, pz);
                baseGroup.add(strap);
                const riv = makeMesh(`bar_corner_rivet_${tag}_${ry > 0.5 * S ? 't' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(px + sx * 0.018 * S, ry, pz + sz * 0.040 * S);
                baseGroup.add(riv);
            }
        }
        // Side recessed panels (+/-X) + nautical rope coil
        const sideTag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `bar_side_panel_${sideTag}`,
            makeRecessedPanel(0.042 * S, L.bodyH - 0.12 * S, L.bodyD - 0.16 * S, 0.036 * S, 0.020 * S, 0.007 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matDarkWood
        );
        sidePanel.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyCenterY, 0);
        baseGroup.add(sidePanel);
    }
    pilasterGeo.dispose(); strapGeo.dispose();

    // Hero Front Tavern Sign Plaque (mounted strictly proud of center bay via mountOnBounds + mountSurfaceDecal)
    const plaqueW = Math.min(0.62 * S, baySpan * 0.92);
    const plaqueH = 0.30 * S;
    const plaqueFrame = markNamedPart(makeMesh('bar_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.032 * S, 0.010 * S, 2, 2.5)), matDarkWood));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.004 * S, [0, 0.06 * S, 0], baseGroup);
    mountSurfaceDecal('bar_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`bar_plaque_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            stud.position.set(sx * (plaqueW * 0.44), sy * (plaqueH * 0.40), 0.017 * S);
            plaqueFrame.add(stud);
        }
    }
    rivetGeo.dispose();

    // 3. Thick Countertop Slab, Brass Corner Guards & Bartender Drip Tray
    const countertop = markNamedPart(makeMesh('bar_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.topThick, L.counterD, 0.022 * S, 2, L.smooth)), matWood));
    countertop.position.set(0, L.counterH - L.topThick * 0.5, 0.02 * S);
    baseGroup.add(countertop);

    const lipTrim = makeMesh('bar_top_molding', makeRoundedBox(L.bodyW + 0.04 * S, 0.034 * S, L.bodyD + 0.04 * S, 0.008 * S, 1, 2.5), matDarkWood);
    lipTrim.position.set(0, L.counterH - L.topThick - 0.014 * S, 0);
    baseGroup.add(lipTrim);

    const dripTray = makeMesh('bar_drip_tray', makeRecessedPanel(0.42 * S, 0.016 * S, 0.14 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matBrass);
    dripTray.position.set(-L.counterW * 0.24, L.counterH + 0.004 * S, -0.14 * S);
    baseGroup.add(dripTray);

    // 4. Front Brass Foot Rail (+Z)
    const railLen = L.bodyW - 0.08 * S;
    const railGeo = makeLatheProfile([[0, -railLen * 0.5], [L.rFootRail, -railLen * 0.5], [L.rFootRail, railLen * 0.5], [0, railLen * 0.5]], 12);
    const footRail = markNamedPart(makeMesh('bar_footrail', railGeo, matBrass));
    footRail.rotation.z = Math.PI * 0.5;
    footRail.position.set(0, L.footRailY, L.footRailZ);
    baseGroup.add(footRail);
    railGeo.dispose();

    const endCapGeo = new THREE.SphereGeometry(L.rFootRail * 1.28, 10, 8);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`bar_footrail_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sx * (railLen * 0.5), L.footRailY, L.footRailZ);
        baseGroup.add(cap);
    }
    endCapGeo.dispose();

    const bracketXs = [-railLen * 0.44, 0, railLen * 0.44];
    for (const [idx, bx] of bracketXs.entries()) {
        makeStrutBetween(`bar_footrail_brace_wall_${idx + 1}`, [bx, L.footRailY, L.frontFaceZ - 0.01 * S], [bx, L.footRailY, L.footRailZ], 0.014 * S, matIron, { parent: baseGroup, embed: 0.012 * S });
        makeStrutBetween(`bar_footrail_brace_floor_${idx + 1}`, [bx, 0.008 * S, L.footRailZ], [bx, L.footRailY, L.footRailZ], 0.014 * S, matIron, { parent: baseGroup, embed: 0.010 * S });
        const footFlange = makeMesh(`bar_footrail_flange_${idx + 1}`, makeRoundedBox(0.056 * S, 0.016 * S, 0.056 * S, 0.006 * S, 1, 2.4), matIron);
        footFlange.position.set(bx, 0.008 * S, L.footRailZ);
        baseGroup.add(footFlange);
    }

    // 5. Rear (-Z) Recessed Service Cabinet + Outward-Swinging Twin Doors + Interior Bottle Shelf
    const rearRecess = markNamedPart(makeMesh(
        'bar_rear_cabinet_recess',
        makeRecessedPanel(L.cabW + 0.04 * S, L.cabH + 0.04 * S, 0.22 * S, 0.028 * S, 0.19 * S, 0.006 * S, { upAxis: '-z' }),
        matDarkWood
    ));
    rearRecess.position.set(0, L.cabCenterY, L.rearFaceZ + 0.08 * S);
    baseGroup.add(rearRecess);

    const innerShelf = makeMesh('bar_rear_inner_shelf', makeRoundedBox(L.cabW - 0.03 * S, 0.022 * S, 0.17 * S, 0.005 * S, 1, 2.5), matWood);
    innerShelf.position.set(0, L.cabCenterY, L.rearFaceZ + 0.095 * S);
    baseGroup.add(innerShelf);

    const openRad = openAmount * 1.48;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.cabCenterY, L.rearFaceZ - 0.012 * S], {
            role: `rear_door_${tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-105, 0] : [0, 105] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(pivot, `door_${tag}_offset`, { rot: [0, sgn > 0 ? -openRad : openRad, 0] });
        const doorPanel = makeMesh(
            `bar_rear_door_${tag}`,
            makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
            matWood
        );
        doorPanel.position.set(-sgn * (L.doorW * 0.5), 0, -L.doorThick * 0.5);
        const hingeTop = makeMesh(`bar_door_hinge_t_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4), matIron);
        hingeTop.position.set(-sgn * 0.06 * S, L.doorH * 0.30, -L.doorThick - 0.004 * S);
        const hingeBot = makeMesh(`bar_door_hinge_b_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4), matIron);
        hingeBot.position.set(-sgn * 0.06 * S, -L.doorH * 0.30, -L.doorThick - 0.004 * S);
        const pull = makeMesh(`bar_door_pull_${tag}`, makeRoundedBox(0.022 * S, 0.075 * S, 0.024 * S, 0.007 * S, 1, 2.5), matBrass);
        pull.position.set(-sgn * (L.doorW - 0.055 * S), 0.02 * S, -L.doorThick - 0.012 * S);
        doorOff.add(doorPanel, hingeTop, hingeBot, pull);
    }

    // 6. Bartender Sliding Coin/Till Drawer (-Z prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_till_pivot', animGroup, [0, L.drawerY, L.rearFaceZ - 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_till_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bar_till_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('bar_till_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matDarkWood);
    drawerFace.position.set(0, 0, -0.008 * S);
    const drawerHandle = makeMesh('bar_till_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerHandle.position.set(0, 0, -0.028 * S);
    const coinGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 10);
    const coinStackL = makeMesh('bar_till_coins_l', coinGeo, matBrass);
    coinStackL.position.set(-0.08 * S, -L.drawerH * 0.34, L.drawerD * 0.32);
    const coinStackR = makeMesh('bar_till_coins_r', coinGeo, matBrass);
    coinStackR.position.set(0.06 * S, -L.drawerH * 0.34, L.drawerD * 0.38);
    drawerOff.add(drawerBox, drawerFace, drawerHandle, coinStackL, coinStackR);
    coinGeo.dispose();

    // 7. Hero Asymmetric Countertop Oak Rum Keg + Cradle + Brass Spigot (Left Side)
    const kegGroup = makeGroup('bar_keg_group');
    const kegX = -L.counterW * 0.30;
    const kegZ = 0.02 * S;
    kegGroup.position.set(kegX, L.counterH, kegZ);
    kegGroup.rotation.y = 0.24;
    animGroup.add(kegGroup);

    const cradleGeo = makeRoundedBox(0.24 * S, 0.075 * S, 0.048 * S, 0.010 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const chock = makeMesh(`bar_keg_chock_${sz > 0 ? 'f' : 'b'}`, cradleGeo, matDarkWood);
        chock.position.set(0, 0.032 * S, sz * 0.10 * S);
        kegGroup.add(chock);
    }
    cradleGeo.dispose();

    const kegGeo = makeLatheProfile([
        [0, -L.kegLen * 0.5], [L.rKegEnd, -L.kegLen * 0.5], [L.rKegMid * 0.96, -L.kegLen * 0.24],
        [L.rKegMid, 0], [L.rKegMid * 0.96, L.kegLen * 0.24], [L.rKegEnd, L.kegLen * 0.5], [0, L.kegLen * 0.5]
    ], 16);
    const kegMesh = markNamedPart(makeMesh('bar_rum_keg', kegGeo, matDarkWood));
    kegMesh.rotation.x = Math.PI * 0.5;
    kegMesh.position.set(0, L.rKegMid + 0.048 * S, 0);
    kegGroup.add(kegMesh);
    kegGeo.dispose();

    const hoopGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rKegMid * 0.985, -0.015 * S], [L.rKegMid * 0.985, 0.015 * S], [0, 0.015 * S]
    ], 16);
    for (const hz of [-0.11 * S, 0.11 * S]) {
        const hoop = makeMesh(`bar_keg_hoop_${hz > 0 ? 'f' : 'b'}`, hoopGeo, matIron);
        hoop.rotation.x = Math.PI * 0.5;
        hoop.position.set(0, L.rKegMid + 0.048 * S, hz);
        kegGroup.add(hoop);
    }
    hoopGeo.dispose();

    makeStrutBetween('bar_keg_spigot_pipe', [0, L.rKegMid + 0.01 * S, L.kegLen * 0.45], [0, L.rKegMid + 0.01 * S, L.kegLen * 0.5 + 0.07 * S], 0.014 * S, matBrass, { parent: kegGroup, embed: 0.010 * S });
    makeStrutBetween('bar_keg_spigot_nozzle', [0, L.rKegMid + 0.015 * S, L.kegLen * 0.5 + 0.062 * S], [0, L.rKegMid - 0.032 * S, L.kegLen * 0.5 + 0.062 * S], 0.011 * S, matBrass, { parent: kegGroup });
    const tapLever = makeMesh('bar_keg_tap_lever', makeRoundedBox(0.068 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4), matBrass);
    tapLever.position.set(0, L.rKegMid + 0.035 * S, L.kegLen * 0.5 + 0.052 * S);
    kegGroup.add(tapLever);

    // 8. Countertop Tankards, Rum Bottles & Candle Accent (Right & Center)
    const rMugBot = 0.046 * S, rMugTop = 0.038 * S, mugH = 0.125 * S;
    const mugGeo = makeLatheProfile([
        [0, 0], [rMugBot, 0], [rMugBot * 0.96, mugH * 0.55], [rMugTop, mugH],
        [rMugTop * 0.84, mugH], [rMugTop * 0.82, mugH * 0.82], [0, mugH * 0.82]
    ], 12);
    const handleGeo = makeTaperedTube([
        [rMugTop * 0.90, mugH * 0.78, 0], [rMugBot + 0.034 * S, mugH * 0.72, 0],
        [rMugBot + 0.036 * S, mugH * 0.28, 0], [rMugBot * 0.92, mugH * 0.22, 0]
    ], 0.009 * S, 8, 6);
    const foamGeo = new THREE.SphereGeometry(rMugTop * 0.86, 10, 7);
    const mugSpots = [
        { x: L.counterW * 0.14, z: 0.14 * S, yaw: 0.45 + (rand() - 0.5) * 0.2 },
        { x: L.counterW * 0.22, z: -0.02 * S, yaw: -0.95 + (rand() - 0.5) * 0.2 }
    ];
    for (const [idx, ms] of mugSpots.entries()) {
        const mGrp = makeGroup(`bar_tankard_${idx + 1}`);
        mGrp.position.set(ms.x, L.counterH - 0.004 * S, ms.z);
        mGrp.rotation.y = ms.yaw;
        const mBody = makeMesh(`bar_tankard_body_${idx + 1}`, mugGeo, matDarkWood);
        const mHandle = makeMesh(`bar_tankard_handle_${idx + 1}`, handleGeo, matBrass);
        const mFoam = makeMesh(`bar_tankard_foam_${idx + 1}`, foamGeo, matFoam);
        mFoam.scale.set(1, 0.58, 1);
        mFoam.position.set(0, mugH * 0.94, 0);
        mGrp.add(mBody, mHandle, mFoam);
        animGroup.add(mGrp);
    }
    mugGeo.dispose(); handleGeo.dispose(); foamGeo.dispose();

    const rBot = 0.044 * S, botH = 0.23 * S;
    const bottleGeo = makeLatheProfile([
        [0, 0], [rBot, 0], [rBot * 1.06, botH * 0.36], [rBot * 0.90, botH * 0.62],
        [rBot * 0.34, botH * 0.78], [rBot * 0.34, botH * 0.94], [rBot * 0.42, botH], [0, botH]
    ], 12);
    const corkGeo = makeLatheProfile([[0, 0], [rBot * 0.28, 0], [rBot * 0.32, 0.030 * S], [0, 0.030 * S]], 8);
    const bottleSpots = [
        { x: L.counterW * 0.31, z: -0.14 * S, mat: matBottle },
        { x: L.counterW * 0.38, z: -0.06 * S, mat: matBottleAlt },
        { x: -0.22 * S, z: L.rearFaceZ + 0.095 * S, y: L.cabCenterY + 0.011 * S, mat: matBottle },
        { x: 0.18 * S, z: L.rearFaceZ + 0.095 * S, y: L.cabCenterY + 0.011 * S, mat: matBottleAlt }
    ];
    for (const [idx, bs] of bottleSpots.entries()) {
        const bGrp = makeGroup(`bar_bottle_${idx + 1}`);
        bGrp.position.set(bs.x, bs.y !== undefined ? bs.y : L.counterH - 0.004 * S, bs.z);
        const bMesh = makeMesh(`bar_bottle_glass_${idx + 1}`, bottleGeo, bs.mat);
        const cMesh = makeMesh(`bar_bottle_cork_${idx + 1}`, corkGeo, matFoam);
        cMesh.position.set(0, botH - 0.006 * S, 0);
        bGrp.add(bMesh, cMesh);
        animGroup.add(bGrp);
    }
    bottleGeo.dispose(); corkGeo.dispose();

    // Right-Side Brass Candlestick Accent (localized night glow)
    const candleX = L.counterW * 0.34, candleZ = 0.18 * S;
    const saucerGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.016 * S], [0.044 * S, 0.018 * S], [0, 0.012 * S]], 12);
    const saucer = makeMesh('bar_candle_saucer', saucerGeo, matBrass);
    saucer.position.set(candleX, L.counterH - 0.003 * S, candleZ);
    const waxGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.095 * S], [0, 0.095 * S]], 10);
    const wax = makeMesh('bar_candle_wax', waxGeo, matFoam);
    wax.position.set(candleX, L.counterH + 0.008 * S, candleZ);
    const flame = makeMesh('bar_candle_flame', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
    flame.scale.set(0.75, 1.45, 0.75);
    flame.position.set(candleX, L.counterH + 0.118 * S, candleZ);
    animGroup.add(saucer, wax, flame);
    saucerGeo.dispose(); waxGeo.dispose();

    // 9. Optional Overhead Timber Canopy Rack & Hanging Ship's Lantern (Structure Knob)
    if (hasOverheadRack) {
        const rackGroup = makeGroup('bar_overhead_rack_group');
        animGroup.add(rackGroup);
        const postX = L.counterW * 0.5 - 0.12 * S;
        const postZ = -0.14 * S;
        const beamY = L.counterH + L.rackH;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH + 0.04 * S, L.postW, 0.014 * S, 2, L.smooth));
        const collarGeo = makeRoundedBox(L.postW + 0.026 * S, 0.045 * S, L.postW + 0.026 * S, 0.008 * S, 1, 2.4);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`bar_canopy_post_${tag}`, postGeo, matDarkWood));
            post.position.set(sx * postX, L.counterH + L.rackH * 0.5 - 0.01 * S, postZ);
            const colBot = makeMesh(`bar_post_collar_b_${tag}`, collarGeo, matIron);
            colBot.position.set(sx * postX, L.counterH + 0.022 * S, postZ);
            const colTop = makeMesh(`bar_post_collar_t_${tag}`, collarGeo, matIron);
            colTop.position.set(sx * postX, beamY - 0.06 * S, postZ);
            rackGroup.add(post, colBot, colTop);
            makeStrutBetween(
                `bar_canopy_knee_${tag}`,
                [sx * postX, beamY - 0.28 * S, postZ],
                [sx * (postX - 0.24 * S), beamY - 0.02 * S, postZ],
                0.022 * S, matDarkWood, { parent: rackGroup, embed: 0.015 * S }
            );
        }
        postGeo.dispose(); collarGeo.dispose();

        const headerBeam = markNamedPart(makeMesh('bar_overhead_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.08 * S, 0.10 * S, 0.12 * S, 0.016 * S, 2, L.smooth)), matDarkWood));
        headerBeam.position.set(0, beamY, postZ);
        const topShelf = makeMesh('bar_overhead_shelf', makeRoundedBox(L.counterW - 0.08 * S, 0.042 * S, 0.28 * S, 0.010 * S, 2, L.smooth), matWood);
        topShelf.position.set(0, beamY + 0.068 * S, postZ + 0.02 * S);
        const ropeRail = makeMesh('bar_overhead_rope', makeTaperedTube([
            [-postX, beamY - 0.05 * S, postZ + 0.065 * S],
            [-postX * 0.45, beamY - 0.11 * S, postZ + 0.065 * S],
            [0, beamY - 0.05 * S, postZ + 0.065 * S],
            [postX * 0.45, beamY - 0.11 * S, postZ + 0.065 * S],
            [postX, beamY - 0.05 * S, postZ + 0.065 * S]
        ], 0.014 * S, 16, 7), matRope);
        rackGroup.add(headerBeam, topShelf, ropeRail);

        // Asymmetric Hanging Brass Ship's Lantern (Left-Center)
        const lantX = -L.counterW * 0.16;
        const lantY = beamY - 0.26 * S;
        const lantZ = postZ + 0.08 * S;
        makeStrutBetween('bar_lantern_chain', [lantX, beamY - 0.02 * S, lantZ], [lantX, lantY + 0.12 * S, lantZ], 0.010 * S, matIron, { parent: rackGroup, embed: 0.010 * S });
        const rLant = 0.075 * S;
        const capGeo = makeLatheProfile([[0, 0], [rLant * 1.15, 0], [rLant * 0.78, 0.045 * S], [rLant * 0.24, 0.080 * S], [0, 0.090 * S]], 10);
        const lantCap = makeMesh('bar_lantern_cap', capGeo, matBrass);
        lantCap.position.set(lantX, lantY + 0.055 * S, lantZ);
        const lantBase = makeMesh('bar_lantern_base', makeLatheProfile([[0, 0], [rLant * 0.95, 0], [rLant * 1.05, 0.032 * S], [0, 0.032 * S]], 10), matBrass);
        lantBase.position.set(lantX, lantY - 0.088 * S, lantZ);
        const lantGlass = makeMesh('bar_lantern_glass', makeLatheProfile([[0, 0], [rLant * 0.82, 0], [rLant * 0.88, 0.06 * S], [rLant * 0.82, 0.12 * S], [0, 0.12 * S]], 10), matGlass, false);
        lantGlass.position.set(lantX, lantY - 0.060 * S, lantZ);
        const lantCore = makeMesh('bar_lantern_flame', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        lantCore.scale.set(0.85, 1.25, 0.85);
        lantCore.position.set(lantX, lantY - 0.005 * S, lantZ);
        rackGroup.add(lantCap, lantBase, lantGlass, lantCore);
        capGeo.dispose();

        // 3 Overhead Hanging Tankard Hooks (Right-Center)
        const hookMugGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.095 * S], [0, 0.095 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const hx = L.counterW * (0.10 + i * 0.11);
            makeStrutBetween(`bar_mug_hook_${i + 1}`, [hx, beamY - 0.02 * S, postZ + 0.04 * S], [hx, beamY - 0.10 * S, postZ + 0.04 * S], 0.007 * S, matBrass, { parent: rackGroup });
            const hm = makeMesh(`bar_hanging_mug_${i + 1}`, hookMugGeo, i === 1 ? matBrass : matWood);
            hm.position.set(hx, beamY - 0.185 * S, postZ + 0.04 * S);
            hm.rotation.z = (rand() - 0.5) * 0.12;
            rackGroup.add(hm);
        }
        hookMugGeo.dispose();

        addAutoCollider(rackGroup, { name: 'col_bar_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.counterW * 0.08, L.counterH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.counterW * 0.16, L.counterH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(baseGroup, { name: 'col_bar_counter', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}