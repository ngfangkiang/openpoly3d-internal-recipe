// Asset: cerberus_dog_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Three-headed dog bed with triple headrest niches, chin pillows, sliding treat drawer,
// asymmetric 3-bowl feeding wing, rear leash hooks, and optional corner night lanterns.

export const meta = {
    id: 'cerberus_dog_bed',
    name: 'Three-Headed Dog Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pet_seating', 'openable_drawer', 'triple_headrest', 'feeding_station'],
    sceneTags: ['dog_bed', 'cerberus', 'pet', 'furniture', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_walnut', options: ['royal_walnut', 'hellhound_obsidian', 'nordic_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedWidth: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hasBowlCaddy: { type: 'boolean', group: 'structure', default: true },
        hasCornerLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Walnut Cerberus Bed',
            values: { colorway: 'royal_walnut', accentColor: '', bedWidth: 1.50, hasBowlCaddy: true, hasCornerLanterns: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Nordic Lounger',
            values: { colorway: 'nordic_cream', accentColor: '', bedWidth: 1.25, hasBowlCaddy: false, hasCornerLanterns: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Hellhound Throne',
            values: { colorway: 'hellhound_obsidian', accentColor: '#FF5A2C', bedWidth: 1.75, hasBowlCaddy: true, hasCornerLanterns: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Guard Nap',
            values: { colorway: 'royal_walnut', accentColor: '#FF9E2C', bedWidth: 1.60, hasBowlCaddy: true, hasCornerLanterns: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Obsidian Lantern Couch',
            values: { colorway: 'hellhound_obsidian', accentColor: '#00E5FF', bedWidth: 1.50, hasBowlCaddy: false, hasCornerLanterns: true, openAmount: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['cerberus_plush_pup', 'triple_pet_feeder_station', 'wooden_pet_toy_chest', 'artisan_leash_wall_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_walnut', 'hellhound_obsidian', 'nordic_cream'], 'royal_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedWidth = clamp(options.bedWidth, 1.25, 1.75, 1.50);
    const hasBowlCaddy = options.hasBowlCaddy !== undefined ? Boolean(options.hasBowlCaddy) : true;
    const hasCornerLanterns = options.hasCornerLanterns !== undefined ? Boolean(options.hasCornerLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bedWidth, hasBowlCaddy, hasCornerLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_walnut: {
            wood: '#7A4F2B', woodDark: '#52321A', cushion: '#9B2E3E',
            pillowA: '#C93B4B', pillowB: '#D4A24C', pillowC: '#3B6E8C',
            trim: '#5A3A22', metal: '#D4A24C', steel: '#B8C4D0',
            toy: '#FFF6E5', glow: '#FF9E2C', plaqueBg: '#3D2414'
        },
        hellhound_obsidian: {
            wood: '#353A44', woodDark: '#23272E', cushion: '#5C1E2B',
            pillowA: '#B83333', pillowB: '#D96B27', pillowC: '#7A2848',
            trim: '#2A2D34', metal: '#C88D44', steel: '#A8B4C0',
            toy: '#E8DEC8', glow: '#FF5A2C', plaqueBg: '#1C1F26'
        },
        nordic_cream: {
            wood: '#C8A579', woodDark: '#9A784F', cushion: '#4A6E63',
            pillowA: '#E5D9C3', pillowB: '#C97B5A', pillowC: '#6B8CAE',
            trim: '#7D6042', metal: '#C9B37E', steel: '#C2CDD8',
            toy: '#FFF6E5', glow: '#FFE299', plaqueBg: '#5C432B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        bedW: bedWidth,
        bedD: 0.96,
        legH: 0.14,
        plinthH: 0.16,
        plinthY: 0.14 + 0.08,
        deckTopY: 0.30,
        mattressH: 0.12,
        seatTopY: 0.42,
        headboardH: 0.46,
        headboardThick: 0.065,
        bolsterW: 0.15,
        bolsterH: 0.21,
        drawerW: Math.min(0.64, bedWidth * 0.44),
        drawerH: 0.11,
        drawerD: 0.54,
        drawerStroke: 0.32,
        plaqueW: 0.34,
        plaqueH: 0.065,
        caddyW: 0.26,
        caddyD: 0.68,
        caddyH: 0.16,
        smooth: roleProfile.smoothness || 2.35,
        rLeg: 0.036,
        rBowl: 0.072,
        rPost: 0.032,
        rTuft: 0.014
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matCushion = makeMat('mat_bed_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matPillowL = makeMat('mat_pillow_l', 'cloth_accent', { color: pal.pillowA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matPillowC = makeMat('mat_pillow_c', 'cloth_accent', { color: pal.pillowB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matPillowR = makeMat('mat_pillow_r', 'cloth_accent', { color: pal.pillowC, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_bed_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', { color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matToy = makeMat('mat_dog_bone', 'primary_surface', { color: pal.toy, roughness: 0.56, metalness: 0.02 });
    const matKibble = makeMat('mat_kibble', 'stone_mineral', { color: '#5A3820', roughness: 0.90, metalness: 0.0 });
    const matWater = makeMat('mat_bowl_water', 'glass_clear', { color: '#6CC4E8', roughness: 0.10, metalness: 0.12 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalNameplate = makeCanvasDecal('decal_cerberus_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const drawPaw = (cx, cy, s) => {
            ctx.fillStyle = pal.metal;
            ctx.beginPath();
            ctx.ellipse(cx, cy + s * 0.28, s * 0.42, s * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
            for (const [dx, dy] of [[-0.42, -0.18], [-0.15, -0.44], [0.15, -0.44], [0.42, -0.18]]) {
                ctx.beginPath();
                ctx.arc(cx + dx * s, cy + dy * s, s * 0.15, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        drawPaw(w * 0.14, h * 0.52, h * 0.26);
        drawPaw(w * 0.86, h * 0.52, h * 0.26);
        ctx.fillStyle = '#FFF3D6';
        ctx.font = `bold ${Math.round(h * 0.42)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CERBERUS', w * 0.5, h * 0.53, w * 0.56);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_cushion) matByName.mat_bed_cushion.color.set(p.cushion);
        if (matByName.mat_pillow_l) matByName.mat_pillow_l.color.set(p.pillowA);
        if (matByName.mat_pillow_c) matByName.mat_pillow_c.color.set(p.pillowB);
        if (matByName.mat_pillow_r) matByName.mat_pillow_r.color.set(p.pillowC);
        if (matByName.mat_bed_trim) matByName.mat_bed_trim.color.set(p.trim);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.metal);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.20);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
    });

    // 1. Turned wooden legs with brass ferrules + perimeter stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 0.62, 0], [L.rLeg * 0.72, 0.035],
        [L.rLeg * 1.05, 0.085], [L.rLeg * 0.92, L.legH + 0.02], [0, L.legH + 0.02]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLeg * 0.66, 0], [L.rLeg * 0.78, 0.042], [0, 0.042]
    ], 12);
    const legInsetX = L.bedW * 0.5 - 0.095;
    const legInsetZ = L.bedD * 0.5 - 0.095;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legInsetX;
            const lz = sz * legInsetZ;
            const leg = markNamedPart(makeMesh(`bed_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`bed_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `bed_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legInsetX, 0.085, -legInsetZ],
            [sx * legInsetX, 0.085, legInsetZ],
            0.015, matWoodDark, { parent: animGroup, embed: 0.015 }
        );
    }
    makeStrutBetween('bed_rear_stretcher', [-legInsetX, 0.085, -legInsetZ], [legInsetX, 0.085, -legInsetZ], 0.015, matWoodDark, { parent: animGroup, embed: 0.015 });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Plinth frame (split front apron around sliding treat drawer + recessed rear & side panels)
    const deckBase = markNamedPart(makeMesh('bed_plinth_deck', makeRoundedBox(L.bedW, 0.045, L.bedD, 0.014, 2, L.smooth), matWood));
    deckBase.position.set(0, L.deckTopY - 0.0225, 0);
    animGroup.add(deckBase);

    const floorSub = makeMesh('bed_plinth_subfloor', makeRoundedBox(L.bedW - 0.06, 0.028, L.bedD - 0.06, 0.008, 1, 2.5), matWoodDark);
    floorSub.position.set(0, L.legH + 0.014, 0);
    animGroup.add(floorSub);

    const sideWallW = 0.045;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `bed_apron_side_${tag}`,
            makeRecessedPanel(sideWallW, L.plinthH - 0.02, L.bedD - 0.06, 0.022, 0.015, 0.006, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        );
        sidePanel.position.set(sgn * (L.bedW * 0.5 - sideWallW * 0.5 - 0.006), L.plinthY, 0);
        animGroup.add(sidePanel);
    }

    const rearApron = markNamedPart(makeMesh(
        'bed_apron_rear',
        makeRecessedPanel(L.bedW - 0.06, L.plinthH - 0.02, 0.045, 0.024, 0.016, 0.006, { upAxis: '-z' }),
        matWood
    ));
    rearApron.position.set(0, L.plinthY, -L.bedD * 0.5 + 0.028);
    animGroup.add(rearApron);

    const frontFlankW = (L.bedW - L.drawerW - 0.09) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flank = makeMesh(
            `bed_apron_front_${tag}`,
            makeRoundedBox(frontFlankW, L.plinthH - 0.018, 0.044, 0.010, 2, 2.5),
            matWood
        );
        flank.position.set(sgn * (L.drawerW * 0.5 + frontFlankW * 0.5 + 0.018), L.plinthY, L.bedD * 0.5 - 0.028);
        animGroup.add(flank);
    }

    // Subtle recessed nightlight strip under front deck lip (localized emissive accent)
    const underGlow = makeMesh('bed_front_nightlight', makeRoundedBox(L.drawerW * 0.72, 0.010, 0.014, 0.004, 1, 2.5), matGlow, false);
    underGlow.position.set(0, L.legH + 0.002, L.bedD * 0.5 - 0.048);
    animGroup.add(underGlow);

    // Front brass nameplate mounted cleanly proud of the front deck rail
    const plaqueFrame = markNamedPart(makeMesh('bed_nameplate_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.016, 0.005, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, deckBase, '+z', 0.002, [0, 0.012, 0], animGroup);
    mountSurfaceDecal('bed_nameplate_decal', plaqueFrame, decalNameplate, [L.plaqueW * 0.90, L.plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

    // 3. Sliding Treat & Toy Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_treat_pivot', animGroup, [0, L.plinthY - 0.006, L.bedD * 0.5 - 0.036], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_treat_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'treat_drawer_box',
        makeRecessedPanel(L.drawerW - 0.012, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('treat_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012, L.drawerH + 0.014, 0.024, 0.008, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008);
    // Bone-shaped brass drawer pull
    const pullBar = makeMesh('treat_drawer_pull_bar', makeRoundedBox(0.11, 0.020, 0.018, 0.007, 1, 2.5), matBrass);
    pullBar.position.set(0, 0, 0.030);
    drawerOff.add(drawerBox, drawerFront, pullBar);
    const pullKnobGeo = new THREE.SphereGeometry(0.014, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const knob = makeMesh(`treat_pull_knob_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, pullKnobGeo, matBrass);
            knob.position.set(sx * 0.056, sy * 0.010, 0.030);
            drawerOff.add(knob);
        }
    }
    pullKnobGeo.dispose();

    // 3 dog biscuits tucked inside the treat drawer
    for (let i = -1; i <= 1; i++) {
        const biscuit = makeMesh(`treat_biscuit_${i + 2}`, makeRoundedBox(0.095, 0.024, 0.036, 0.010, 1, 2.4), matToy);
        biscuit.position.set(i * 0.13, -0.024, -0.18 + (i === 0 ? 0.04 : -0.02));
        biscuit.rotation.y = (rand() - 0.5) * 0.45;
        drawerOff.add(biscuit);
    }

    // 4. Triple-Bay Scalloped Headboard + Rear Leash Hooks (Back 3/4 Detail!)
    const hbZ = -L.bedD * 0.5 + L.headboardThick * 0.5 + 0.008;
    const hbBaseY = L.deckTopY - 0.012;
    const baySpan = (L.bedW - 0.12) / 3;
    const halfW = L.bedW * 0.5 - 0.02;
    const archPts = [[-halfW, 0], [halfW, 0], [halfW, L.headboardH * 0.62]];
    // Three sculpted arches along top of headboard (from +X to -X)
    for (let b = 2; b >= 0; b--) {
        const bayCx = (b - 1) * baySpan;
        const archR = baySpan * 0.46;
        const peakLift = b === 1 ? 0.075 : 0.025;
        for (let k = 0; k <= 6; k++) {
            const a = (k / 6) * Math.PI;
            const px = bayCx + Math.cos(a) * archR;
            const py = L.headboardH * 0.64 + Math.sin(a) * (L.headboardH * 0.28 + peakLift);
            archPts.push([px, py]);
        }
    }
    archPts.push([-halfW, L.headboardH * 0.62]);
    const headboardGeo = makeBeveledExtrude(archPts, L.headboardThick, 0.012, { axis: 'z', bevelSegments: 2, cornerRadius: 0.012 });
    const headboard = markNamedPart(makeMesh('bed_triple_headboard', headboardGeo, matWood));
    headboard.position.set(0, hbBaseY, hbZ);
    animGroup.add(headboard);

    // Three brass paw-crest medallions on the headboard arches + 3 rear leash hooks
    const crestGeo = makeLatheProfile([[0, 0], [0.046, 0], [0.048, 0.014], [0.036, 0.022], [0, 0.024]], 12);
    const hookGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.016, 0.012], [0.009, 0.032], [0.014, 0.042], [0, 0.044]], 10);
    for (let b = -1; b <= 1; b++) {
        const tag = b < 0 ? 'r' : b > 0 ? 'l' : 'c';
        const bayCx = b * baySpan;
        const crestY = hbBaseY + L.headboardH * (b === 0 ? 0.84 : 0.74);

        const crest = markNamedPart(makeMesh(`headboard_crest_${tag}`, crestGeo, matBrass));
        crest.rotation.x = Math.PI * 0.5;
        crest.position.set(bayCx, crestY, hbZ + L.headboardThick * 0.5 - 0.002);
        animGroup.add(crest);

        // Recessed rear wainscoting panel on back of each bay
        const rearBay = makeMesh(
            `headboard_rear_panel_${tag}`,
            makeRecessedPanel(baySpan * 0.78, L.headboardH * 0.48, 0.022, 0.020, 0.012, 0.005, { upAxis: '-z' }),
            matWoodDark
        );
        rearBay.position.set(bayCx, hbBaseY + L.headboardH * 0.34, hbZ - L.headboardThick * 0.5 - 0.004);
        animGroup.add(rearBay);

        // Brass leash hook on the rear of the headboard (1 for each of the 3 heads!)
        const hook = makeMesh(`rear_leash_hook_${tag}`, hookGeo, matBrass);
        hook.rotation.x = -Math.PI * 0.5;
        hook.position.set(bayCx, hbBaseY + L.headboardH * 0.64, hbZ - L.headboardThick * 0.5 + 0.002);
        animGroup.add(hook);
    }
    crestGeo.dispose();
    hookGeo.dispose();

    // 5. Plush Quilted Mattress + Wrap-Around Side Bolsters + Triple Chin Pillows
    const mattressW = L.bedW - 0.14;
    const mattressD = L.bedD - 0.14;
    const mattress = markNamedPart(makeMesh(
        'bed_plush_mattress',
        makeRoundedBox(mattressW, L.mattressH, mattressD, 0.055, 3, 2.2),
        matCushion
    ));
    mattress.position.set(0, L.deckTopY + L.mattressH * 0.5 - 0.008, 0.02);
    animGroup.add(mattress);

    // Quilted button tufts on mattress top
    const tuftGeo = new THREE.SphereGeometry(L.rTuft, 8, 6);
    for (let ix = -1; ix <= 1; ix++) {
        for (let iz = -1; iz <= 1; iz += 2) {
            const tuft = makeMesh(`mattress_tuft_${ix + 2}_${iz > 0 ? 'f' : 'b'}`, tuftGeo, matBrass);
            tuft.scale.set(1, 0.45, 1);
            tuft.position.set(ix * mattressW * 0.28, L.seatTopY - 0.008, 0.05 + iz * mattressD * 0.18);
            animGroup.add(tuft);
        }
    }
    tuftGeo.dispose();

    // Left & Right wrap-around bolster armrests + wooden side arm rails
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armRail = makeMesh(
            `bed_arm_rail_${tag}`,
            makeRoundedBox(0.055, 0.22, L.bedD - 0.10, 0.016, 2, L.smooth),
            matWood
        );
        armRail.position.set(sgn * (L.bedW * 0.5 - 0.036), L.deckTopY + 0.10, 0);
        const bolster = markNamedPart(makeMesh(
            `bed_side_bolster_${tag}`,
            makeRoundedBox(L.bolsterW, L.bolsterH, L.bedD - 0.22, 0.068, 3, 2.15),
            matTrim
        ));
        bolster.position.set(sgn * (L.bedW * 0.5 - L.bolsterW * 0.5 - 0.058), L.deckTopY + L.bolsterH * 0.5 + 0.035, -0.02);
        animGroup.add(armRail, bolster);
    }

    // THREE DISTINCT CHIN-REST PILLOWS (Left, Center, Right) arranged in a Cerberus arc!
    const pillowW = baySpan * 0.84;
    const pillowConfigs = [
        { tag: 'l', x: baySpan * 0.92, z: -L.bedD * 0.5 + 0.22, rotY: -0.22, rotX: 0.14, mat: matPillowL },
        { tag: 'c', x: 0, z: -L.bedD * 0.5 + 0.19, rotY: 0.0, rotX: 0.18, mat: matPillowC },
        { tag: 'r', x: -baySpan * 0.92, z: -L.bedD * 0.5 + 0.22, rotY: 0.22, rotX: 0.14, mat: matPillowR }
    ];
    for (const cfg of pillowConfigs) {
        const pillow = markNamedPart(makeMesh(
            `cerberus_pillow_${cfg.tag}`,
            makeRoundedBox(pillowW, 0.155, 0.22, 0.068, 3, 2.15),
            cfg.mat
        ));
        pillow.position.set(cfg.x, L.seatTopY + 0.055, cfg.z);
        pillow.rotation.set(cfg.rotX, cfg.rotY + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.04);
        const collarTrim = makeMesh(
            `pillow_piping_${cfg.tag}`,
            makeRoundedBox(pillowW * 0.34, 0.026, 0.042, 0.010, 1, 2.5),
            matBrass
        );
        collarTrim.position.set(0, 0.02, 0.095);
        pillow.add(collarTrim);
        animGroup.add(pillow);
    }

    // Plush chew bone toy resting asymmetrically on front-right corner of mattress
    const toyGroup = makeMesh('chew_bone_shaft', makeRoundedBox(0.16, 0.034, 0.042, 0.014, 2, 2.3), matToy);
    toyGroup.position.set(-mattressW * 0.28, L.seatTopY + 0.012, mattressD * 0.28);
    toyGroup.rotation.y = 0.42;
    const boneEndGeo = new THREE.SphereGeometry(0.026, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const endKnob = makeMesh(`chew_bone_end_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boneEndGeo, matToy);
            endKnob.position.set(sx * 0.075, 0, sz * 0.018);
            toyGroup.add(endKnob);
        }
    }
    boneEndGeo.dispose();
    animGroup.add(toyGroup);

    // 6. Optional Structure Knob 1: Asymmetric 3-Bowl Feeding Caddy Wing on +X Side
    if (hasBowlCaddy) {
        const caddyX = L.bedW * 0.5 + L.caddyW * 0.5 - 0.012;
        const caddyTopY = L.legH + L.caddyH;
        const caddyBase = markNamedPart(makeMesh(
            'bowl_caddy_body',
            makeRoundedBox(L.caddyW, L.caddyH, L.caddyD, 0.018, 2, L.smooth),
            matWood
        ));
        caddyBase.position.set(caddyX, L.legH + L.caddyH * 0.5, 0.02);
        animGroup.add(caddyBase);

        // Two supporting outer legs for the feeding caddy (zero floating!)
        const cLegGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.024, L.legH + 0.015], [0, L.legH + 0.015]], 10);
        for (const sz of [-1, 1]) {
            const cLeg = makeMesh(`caddy_leg_${sz > 0 ? 'f' : 'b'}`, cLegGeo, matWoodDark);
            cLeg.position.set(caddyX + L.caddyW * 0.24, 0, 0.02 + sz * (L.caddyD * 0.36));
            animGroup.add(cLeg);
        }
        cLegGeo.dispose();

        // Three stainless steel bowls (2 kibble + 1 water) for the three heads!
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBowl * 0.72, 0], [L.rBowl * 0.96, 0.036], [L.rBowl, 0.044],
            [L.rBowl * 0.86, 0.044], [L.rBowl * 0.78, 0.014], [0, 0.014]
        ], 14);
        const fillGeo = makeLatheProfile([[0, 0], [L.rBowl * 0.76, 0], [L.rBowl * 0.72, 0.020], [0, 0.024]], 12);
        for (let i = -1; i <= 1; i++) {
            const bz = 0.02 + i * 0.205;
            const bowl = markNamedPart(makeMesh(`feeding_bowl_${i + 2}`, bowlGeo, matSteel));
            bowl.position.set(caddyX, caddyTopY - 0.008, bz);
            const fill = makeMesh(`feeding_fill_${i + 2}`, fillGeo, i === 0 ? matWater : matKibble);
            fill.position.set(caddyX, caddyTopY + 0.006, bz);
            animGroup.add(bowl, fill);
        }
        bowlGeo.dispose();
        fillGeo.dispose();
    }

    // 7. Optional Structure Knob 2: Rear Corner Bedposts with Warm Pet-Safe Night Lanterns
    if (hasCornerLanterns) {
        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.1, 0], [L.rPost * 0.92, 0.16],
            [L.rPost * 1.15, 0.24], [L.rPost * 0.88, 0.44], [L.rPost * 1.05, 0.48], [0, 0.48]
        ], 12);
        const capGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.042, 0.032], [0.014, 0.056], [0, 0.062]], 10);
        const bulbGeo = new THREE.SphereGeometry(0.024, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.bedW * 0.5 - 0.036);
            const pz = hbZ;
            const post = markNamedPart(makeMesh(`corner_bedpost_${tag}`, postGeo, matWoodDark));
            post.position.set(px, L.deckTopY - 0.015, pz);

            const lanternY = L.deckTopY + 0.465;
            const collar = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.088, 0.022, 0.088, 0.008, 1, 2.5), matBrass);
            collar.position.set(px, lanternY, pz);

            const glass = makeMesh(`lantern_glass_${tag}`, makeRoundedBox(0.068, 0.082, 0.068, 0.012, 2, 2.4), matGlass, false);
            glass.position.set(px, lanternY + 0.050, pz);

            const bulb = makeMesh(`lantern_core_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(px, lanternY + 0.048, pz);

            const roof = makeMesh(`lantern_cap_${tag}`, capGeo, matBrass);
            roof.position.set(px, lanternY + 0.088, pz);

            animGroup.add(post, collar, glass, bulb, roof);
        }
        postGeo.dispose();
        capGeo.dispose();
        bulbGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('slot_1', animGroup, [baySpan * 0.92, L.seatTopY + 0.13, -L.bedD * 0.5 + 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0, L.seatTopY + 0.13, -L.bedD * 0.5 + 0.19], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [-baySpan * 0.92, L.seatTopY + 0.13, -L.bedD * 0.5 + 0.22], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hbBaseY + L.headboardH, hbZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_cerberus_dog_bed', type: 'box', parentNode: animGroup, layer: 'prop' });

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