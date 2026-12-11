// Asset: rts_tech_lab | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical sci-fi RTS research facility with armored plinth, recessed blast vestibule,
// plasma containment dome, 360-degree rotating rooftop sensor dish, and toggleable cryo-reactor annex.

export const meta = {
    id: 'rts_tech_lab',
    name: 'RTS Tech Lab',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.6,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['building_exterior', 'rotary_radar', 'energy_core', 'night_windows', 'equippable_sockets'],
    sceneTags: ['rts', 'tech_lab', 'scifi', 'building', 'research', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terran_steel', options: ['terran_steel', 'vanguard_cobalt', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasReactorAnnex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terran Tech Lab',
            values: { colorway: 'terran_steel', accentColor: '', footprintWidth: 4.6, hasReactorAnnex: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Outpost Lab',
            values: { colorway: 'terran_steel', accentColor: '', footprintWidth: 4.0, hasReactorAnnex: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Command Research Hub',
            values: { colorway: 'vanguard_cobalt', accentColor: '', footprintWidth: 5.2, hasReactorAnnex: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Overclock Mode',
            values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', footprintWidth: 4.9, hasReactorAnnex: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Core Bunker',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', footprintWidth: 4.6, hasReactorAnnex: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_supply_depot', 'rts_missile_turret', 'rts_resource_refinery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terran_steel', 'vanguard_cobalt', 'hazard_amber'], 'terran_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasReactorAnnex = options.hasReactorAnnex !== undefined ? Boolean(options.hasReactorAnnex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasReactorAnnex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terran_steel: {
            hull: '#C2CBD4',
            armor: '#46505C',
            plinth: '#5D6570',
            faction: '#2F6FD6',
            metal: '#B2BECB',
            brass: '#D4A24C',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        vanguard_cobalt: {
            hull: '#B8C6D8',
            armor: '#364152',
            plinth: '#545D6A',
            faction: '#C93B4B',
            metal: '#A9B6C4',
            brass: '#D8AC52',
            glass: '#89CEF2',
            glow: '#2AE8FF'
        },
        hazard_amber: {
            hull: '#D4CBB8',
            armor: '#3E444D',
            plinth: '#5F6168',
            faction: '#D98A2B',
            metal: '#B6BDC4',
            brass: '#CC9A42',
            glass: '#9BD4E8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terran_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallWBase = (hasReactorAnnex ? footprintWidth * 0.72 : footprintWidth * 0.84) * S;
    const wallXOffset = hasReactorAnnex ? -0.34 * S : 0;

    const L = strictLayout({
        S,
        hasReactorAnnex: hasReactorAnnex ? 1 : 0,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH: 0.28 * S,
        plinthD: 4.55 * S,
        padH: 0.14 * S,
        wallW: wallWBase,
        wallH: 2.08 * S,
        wallD: 3.15 * S,
        wallX: wallXOffset,
        wallTaper: 0.90,
        roofDeckH: 0.24 * S,
        rPedestal: 0.44 * S,
        pedestalH: 0.68 * S,
        rDish: 0.76 * S,
        rCoreRing: 0.66 * S,
        rCoreDome: 0.56 * S,
        rTank: 0.34 * S,
        tankH: 1.48 * S,
        rPipe: 0.085 * S
    });

    const padBaseY = L.plinthH - 0.02 * S;
    const padTopY = padBaseY + L.padH;
    const wallBaseY = padTopY - 0.02 * S;
    const wallTopY = wallBaseY + L.wallH;
    const roofBaseY = wallTopY - 0.03 * S;
    const roofTopY = roofBaseY + L.roofDeckH;

    // Materials (5-tier PBR roughness ladder, spread >= 0.22)
    const matPlinth = makeMat('mat_lab_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_lab_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_lab_armor', 'secondary_trim', {
        color: pal.armor,
        roughness: 0.54,
        metalness: 0.34,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFaction = makeMat('mat_lab_faction', 'cloth_accent', {
        color: pal.faction,
        roughness: 0.42,
        metalness: 0.08
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });
    const matCore = makeMat('mat_lab_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.18] });

    const matScreen = makeCanvasDecal('mat_lab_screen', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#101C28',
            primaryColor: glowHex,
            accentColor: pal.faction
        });
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TECH LAB 04', w * 0.5, h * 0.22, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SYNC: 99.4%', w * 0.5, h * 0.84, w * 0.78);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.22,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_lab_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242C36';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.faction;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        for (let k = 0; k < 3; k++) {
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.5);
            ctx2d.rotate((k * Math.PI) / 3);
            ctx2d.beginPath();
            ctx2d.ellipse(0, 0, w * 0.27, h * 0.11, 0, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.30,
        metalness: 0.22
    });

    const matHazard = makeCanvasDecal('mat_lab_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        const stripeW = 48;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1D2228';
        ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR R&D', w * 0.5, h * 0.52, w * 0.50);
    }, {
        width: 512,
        height: 128,
        transparent: false,
        roughness: 0.48,
        metalness: 0.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terran_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_hull) matByName.mat_lab_hull.color.set(p.hull);
        if (matByName.mat_lab_armor) matByName.mat_lab_armor.color.set(p.armor);
        if (matByName.mat_lab_plinth) matByName.mat_lab_plinth.color.set(p.plinth);
        if (matByName.mat_lab_faction) matByName.mat_lab_faction.color.set(p.faction);
        if (matByName.mat_lab_metal) matByName.mat_lab_metal.color.set(p.metal);
        if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
        if (matByName.mat_lab_core) {
            matByName.mat_lab_core.color.set(g);
            setDayEmissive(matByName.mat_lab_core, g, 0.38);
            setNightEmissive(matByName.mat_lab_core, g, 1.55);
        }
        if (matByName.mat_lab_screen) {
            setDayEmissive(matByName.mat_lab_screen, g, 0.25);
            setNightEmissive(matByName.mat_lab_screen, g, 1.25);
        }
    });

    // 1. Armored Plinth & Stepped Foundation Pad
    const plinth = markNamedPart(makeMesh(
        'lab_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4, 0.96)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const upperPad = markNamedPart(makeMesh(
        'lab_foundation_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.38 * S, L.padH, L.plinthD - 0.38 * S, 0.05 * S, 2, 2.5)),
        matArmor
    ));
    upperPad.position.set(0, padBaseY + L.padH * 0.5, 0);
    animGroup.add(upperPad);

    // Corner bumper bollards strictly clamped inside plinth bounds
    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.08 * S],
        [0.11 * S, 0.12 * S],
        [0.10 * S, 0.34 * S],
        [0.07 * S, 0.38 * S],
        [0, 0.38 * S]
    ], lodSeg(10, 8)));
    const bolX = L.plinthW * 0.5 - 0.28 * S;
    const bolZ = L.plinthD * 0.5 - 0.28 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matBrass);
            b.position.set(sx * bolX, L.plinthH - 0.02 * S, sz * bolZ);
            animGroup.add(b);
        }
    }
    bollardGeo.dispose();

    // Front sloped entry ramp bridged into plinth and upper pad
    const doorX = L.wallX - 0.18 * S;
    const rampPts = [
        [0, 0],
        [0.54 * S, 0],
        [0.54 * S, 0.03 * S],
        [0.08 * S, L.padH + 0.02 * S],
        [0, L.padH + 0.02 * S]
    ];
    const rampMesh = markNamedPart(makeMesh(
        'lab_entry_ramp',
        makeBeveledExtrude(rampPts, 1.46 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S }),
        matPlinth
    ));
    rampMesh.position.set(doorX, padBaseY, L.plinthD * 0.5 - 0.56 * S);
    animGroup.add(rampMesh);

    // 2. Main Tapered Lab Hull & Armored Waist Belt
    const mainHull = markNamedPart(makeMesh(
        'lab_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.10 * S, 2, 2.4, L.wallTaper)),
        matHull
    ));
    mainHull.position.set(L.wallX, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainHull);

    const armorBelt = markNamedPart(makeMesh(
        'lab_armor_belt',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.12 * S, 0.52 * S, L.wallD + 0.12 * S, 0.06 * S, 2, 2.5, 0.96)),
        matArmor
    ));
    armorBelt.position.set(L.wallX, wallBaseY + 0.26 * S, 0);
    animGroup.add(armorBelt);

    const factionBand = makeMesh(
        'lab_faction_band',
        makeRoundedBox(L.wallW * 0.94 + 0.06 * S, 0.22 * S, L.wallD * 0.94 + 0.06 * S, 0.03 * S, 2, 2.5),
        matFaction
    );
    factionBand.position.set(L.wallX, wallBaseY + L.wallH * 0.68, 0);
    animGroup.add(factionBand);

    // 4 heavy corner buttress ribs
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH + 0.04 * S, 0.34 * S, 0.05 * S, 2, 2.5, 0.84));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`lab_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            rib.position.set(L.wallX + sx * (L.wallW * 0.47), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.47));
            animGroup.add(rib);
        }
    }
    buttressGeo.dispose();

    // 3. Front Recessed Blast-Door Vestibule (+Z Hero Facade)
    const doorW = 1.24 * S;
    const doorH = 1.46 * S;
    const doorD = 0.34 * S;
    const doorRecess = 0.20 * S;
    const frontWallZ = L.wallD * 0.5;
    // Keep recessed back wall strictly proud of tapered hull face
    const doorCenterZ = frontWallZ + 0.09 * S;

    const doorFrame = markNamedPart(makeMesh(
        'lab_blast_door_frame',
        makeRecessedPanel(doorW, doorH, doorD, 0.12 * S, doorRecess, 0.025 * S),
        matArmor
    ));
    doorFrame.position.set(doorX, wallBaseY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    // Split armored blast door leaves inside recess
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, doorH - 0.24 * S, 0.07 * S, 0.015 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`lab_blast_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matMetal);
        leaf.position.set(doorX + sgn * 0.245 * S, wallBaseY + doorH * 0.5, doorCenterZ + 0.01 * S);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    const doorStatusBar = makeMesh(
        'lab_door_status_bar',
        makeRoundedBox(0.86 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.5),
        matCore,
        false
    );
    doorStatusBar.position.set(doorX, wallBaseY + doorH - 0.04 * S, doorCenterZ + doorD * 0.5 + 0.01 * S);
    animGroup.add(doorStatusBar);

    // Armored entry canopy + twin struts + hazard plaque
    const canopyY = wallBaseY + doorH + 0.20 * S;
    const entryCanopy = markNamedPart(makeMesh(
        'lab_entry_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.22 * S, 0.72 * S, 0.04 * S, 2, 2.4)),
        matArmor
    ));
    entryCanopy.position.set(doorX, canopyY, frontWallZ + 0.34 * S);
    animGroup.add(entryCanopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `entry_strut_${sgn > 0 ? 'l' : 'r'}`,
            [doorX + sgn * 0.64 * S, wallBaseY + doorH * 0.68, frontWallZ + 0.06 * S],
            [doorX + sgn * 0.64 * S, canopyY - 0.04 * S, frontWallZ + 0.58 * S],
            0.04 * S,
            matMetal,
            { parent: animGroup, embed: 0.03 * S }
        );
    }

    mountSurfaceDecal('lab_entry_hazard_decal', entryCanopy, matHazard, [1.28 * S, 0.16 * S], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    // Front-left recessed telemetry bay & glowing monitor screen
    const frontBayX = L.wallX + L.wallW * 0.30;
    const frontBayY = wallBaseY + 1.16 * S;
    const taperAtBay = 1 - (1 - L.wallTaper) * ((frontBayY - wallBaseY) / L.wallH);
    const frontBayZ = L.wallD * 0.5 * taperAtBay + 0.08 * S;
    const teleBay = markNamedPart(makeMesh(
        'lab_front_telemetry_bay',
        makeRecessedPanel(0.92 * S, 0.64 * S, 0.22 * S, 0.08 * S, 0.10 * S, 0.02 * S),
        matArmor
    ));
    teleBay.position.set(frontBayX, frontBayY, frontBayZ);
    animGroup.add(teleBay);

    mountSurfaceDecal('lab_front_screen_decal', teleBay, matScreen, [0.70 * S, 0.42 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.10 * S,
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // 4. Back (-Z) & Side (-X) Architectural Detail (4-View Polish)
    const backWallZ = -(L.wallD * 0.5 * taperAtBay + 0.07 * S);
    const heatSinkGeo = makeRecessedPanel(0.96 * S, 0.88 * S, 0.24 * S, 0.09 * S, 0.12 * S, 0.02 * S, { face: '-z' });
    for (const sgn of [-1, 1]) {
        const hs = makeMesh(`lab_rear_heatsink_${sgn > 0 ? 'l' : 'r'}`, heatSinkGeo, matArmor);
        hs.position.set(L.wallX + sgn * (L.wallW * 0.24), wallBaseY + 1.18 * S, backWallZ);
        animGroup.add(hs);
        // Glowing coolant fin bars inside rear heat sink
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(
                `lab_rear_fin_${sgn > 0 ? 'l' : 'r'}_${f}`,
                makeRoundedBox(0.68 * S, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5),
                f === 1 ? matCore : matMetal,
                f !== 1
            );
            fin.position.set(L.wallX + sgn * (L.wallW * 0.24), wallBaseY + (0.96 + f * 0.22) * S, backWallZ - 0.02 * S);
            animGroup.add(fin);
        }
    }
    heatSinkGeo.dispose();

    // Rear vertical armored coolant conduit
    const rearPipe = makeMesh(
        'lab_rear_coolant_pipe',
        makeTaperedTube([
            [L.wallX, wallBaseY + 0.18 * S, -(L.wallD * 0.5 + 0.14 * S)],
            [L.wallX, wallBaseY + 1.15 * S, -(L.wallD * 0.5 + 0.14 * S)],
            [L.wallX, wallTopY - 0.14 * S, -(L.wallD * 0.5 - 0.06 * S)]
        ], L.rPipe, lodSeg(12, 8), lodSeg(8, 6)),
        matBrass
    );
    animGroup.add(rearPipe);

    // Right (-X) side observation viewport bay + circular emblem
    const sideWallX = L.wallX - (L.wallW * 0.5 * taperAtBay + 0.07 * S);
    const sideBay = markNamedPart(makeMesh(
        'lab_right_sensor_bay',
        makeRecessedPanel(0.24 * S, 0.86 * S, 1.12 * S, 0.09 * S, 0.12 * S, 0.02 * S, { upAxis: '-x' }),
        matArmor
    ));
    sideBay.position.set(sideWallX, wallBaseY + 1.16 * S, 0.12 * S);
    animGroup.add(sideBay);

    const sideGlowStrip = makeMesh(
        'lab_right_glow_strip',
        makeRoundedBox(0.06 * S, 0.52 * S, 0.78 * S, 0.015 * S, 1, 2.5),
        matCore,
        false
    );
    sideGlowStrip.position.set(sideWallX - 0.01 * S, wallBaseY + 1.16 * S, 0.12 * S);
    animGroup.add(sideGlowStrip);

    // 5. Stepped Roof Deck & Parapet Trim (Top-Down RTS Readability)
    const roofW = L.wallW * 0.88;
    const roofD = L.wallD * 0.86;
    const roofDeck = markNamedPart(makeMesh(
        'lab_roof_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(roofW, L.roofDeckH, roofD, 0.06 * S, 2, 2.4, 0.94)),
        matArmor
    ));
    roofDeck.position.set(L.wallX, roofBaseY + L.roofDeckH * 0.5, 0);
    animGroup.add(roofDeck);

    // Front & rear roof parapet lips (stepped cleanly in X so zero corner overlap)
    const paraFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofW - 0.36 * S, 0.16 * S, 0.14 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const p = makeMesh(`roof_parapet_${sz > 0 ? 'f' : 'b'}`, paraFBGeo, matFaction);
        p.position.set(L.wallX, roofTopY + 0.06 * S, sz * (roofD * 0.5 - 0.10 * S));
        animGroup.add(p);
    }
    paraFBGeo.dispose();

    // 6. Glowing Plasma Containment Dome & Articulated Energy Core (`core_pivot`)
    const coreX = L.wallX - L.wallW * 0.18;
    const coreZ = 0.22 * S;
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCoreRing + 0.08 * S, 0],
        [L.rCoreRing + 0.08 * S, 0.12 * S],
        [L.rCoreRing, 0.22 * S],
        [L.rCoreRing - 0.04 * S, 0.26 * S],
        [0, 0.26 * S]
    ], lodSeg(16, 12)));
    const coreBaseRing = markNamedPart(makeMesh('lab_core_ring', ringGeo, matArmor));
    coreBaseRing.position.set(coreX, roofTopY - 0.02 * S, coreZ);
    animGroup.add(coreBaseRing);

    const coreCenterY = roofTopY + 0.56 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [coreX, coreCenterY, coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.85 }
    }));

    // Faceted glowing plasma crystal inside containment dome
    const crystalRaw = makeLatheProfile([
        [0, -0.24 * S],
        [0.18 * S, 0],
        [0, 0.24 * S]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw, true));
    const coreCrystal = markNamedPart(makeMesh('lab_plasma_crystal', crystalGeo, matCore, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    // Concentric brass gyro ring around crystal
    const gyroRingGeo = makeTaperedTube(
        Array.from({ length: 17 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [Math.cos(a) * 0.30 * S, Math.sin(a) * 0.14 * S, Math.sin(a) * 0.26 * S];
        }),
        0.026 * S,
        lodSeg(16, 12),
        lodSeg(8, 6),
        { closed: true }
    );
    const gyroRing = makeMesh('lab_core_gyro_ring', gyroRingGeo, matBrass);
    gyroRing.userData.allowFloat = true;
    corePivot.add(gyroRing);

    // Translucent hemispherical containment dome (closed FrontSide, depthWrite: false)
    const domePts = [];
    const domeSteps = 10;
    for (let i = 0; i <= domeSteps; i++) {
        const a = (i / domeSteps) * Math.PI * 0.5;
        domePts.push([Math.cos(a) * L.rCoreDome, Math.sin(a) * L.rCoreDome * 1.08]);
    }
    domePts.push([0, L.rCoreDome * 1.08]);
    const domeMesh = markNamedPart(makeMesh('lab_containment_dome', makeLatheProfile(domePts, lodSeg(18, 12)), matGlass, false));
    domeMesh.position.set(coreX, roofTopY + 0.20 * S, coreZ);
    animGroup.add(domeMesh);

    // 4 external armored containment ribs arching over the dome
    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const ribPts = [];
        for (let t = 0; t <= 6; t++) {
            const elev = (t / 6) * (Math.PI * 0.44);
            const r = L.rCoreDome + 0.045 * S;
            ribPts.push([
                coreX + c * Math.cos(elev) * r,
                roofTopY + 0.20 * S + Math.sin(elev) * r * 1.08,
                coreZ + s * Math.cos(elev) * r
            ]);
        }
        const ribMesh = makeMesh(`lab_dome_rib_${k + 1}`, makeTaperedTube(ribPts, [0.055 * S, 0.042 * S, 0.036 * S], 8, 6), matMetal);
        animGroup.add(ribMesh);
    }

    const domeCapTopY = roofTopY + 0.20 * S + L.rCoreDome * 1.08;
    const domeCap = makeMesh(
        'lab_dome_apex_cap',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.20 * S, 0],
            [0.18 * S, 0.07 * S],
            [0.11 * S, 0.11 * S],
            [0, 0.11 * S]
        ], lodSeg(12, 8))),
        matArmor
    );
    domeCap.position.set(coreX, domeCapTopY - 0.03 * S, coreZ);
    animGroup.add(domeCap);

    // Circular faction emblem mounted on dome apex cap
    mountSurfaceDecal('lab_dome_emblem_decal', domeCap, matEmblem, [0.22 * S, 0.22 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // 7. 360-Degree Rotating Rooftop Radar / Sensor Dish (`rotor_pivot`)
    // Placed high on left-rear pedestal so full 360-degree sweep clears dome and parapets
    const radarX = L.wallX + L.wallW * 0.24;
    const radarZ = -L.wallD * 0.20;
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestal, 0],
        [L.rPedestal * 0.92, L.pedestalH * 0.35],
        [L.rPedestal * 0.72, L.pedestalH * 0.78],
        [L.rPedestal * 0.80, L.pedestalH],
        [0, L.pedestalH]
    ], lodSeg(14, 10)));
    const radarPedestal = markNamedPart(makeMesh('lab_radar_pedestal', pedGeo, matArmor));
    radarPedestal.position.set(radarX, roofTopY - 0.02 * S, radarZ);
    animGroup.add(radarPedestal);

    const radarYawY = roofTopY + L.pedestalH + 0.08 * S;
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [radarX, radarYawY, radarZ], {
        role: 'radar_yaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));

    // Turntable collar + U-yoke cradle at rotor_pivot local origin
    const yokeBase = makeMesh(
        'radar_yoke_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.22 * S, 0.48 * S, 0.04 * S, 2, 2.5)),
        matFaction
    );
    yokeBase.position.set(0, 0.02 * S, 0);
    rotorPivot.add(yokeBase);

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.44 * S, 0.22 * S, 0.025 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matArmor);
        arm.position.set(sgn * 0.22 * S, 0.28 * S, 0);
        rotorPivot.add(arm);
    }
    yokeArmGeo.dispose();

    // Tilted parabolic dish assembly sunk into makeOffsetGroup (keeps rotor_pivot strictly zeroed)
    const dishOffset = makeOffsetGroup(rotorPivot, 'radar_dish_offset', { rot: [-0.46, 0, 0], pos: [0, 0.48 * S, 0.04 * S] });

    // Parabolic dish sculpted along +Y then rotated +90 deg X so concave face points +Z
    const dishProfile = [
        [0, -0.08 * S],
        [0.24 * S, -0.06 * S],
        [L.rDish * 0.65, 0.05 * S],
        [L.rDish, 0.22 * S],
        [L.rDish - 0.04 * S, 0.25 * S],
        [L.rDish * 0.60, 0.11 * S],
        [0.18 * S, 0.02 * S],
        [0, 0.02 * S]
    ];
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishProfile, lodSeg(18, 12)));
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matHull));
    dishMesh.rotation.x = Math.PI * 0.5;
    dishOffset.add(dishMesh);

    // Dish rim ring & rear counterweight pack
    const dishBackPack = makeMesh(
        'radar_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matArmor
    );
    dishBackPack.position.set(0, 0, -0.14 * S);
    dishOffset.add(dishBackPack);

    // Feed horn tripod struts & glowing emitter tip
    const hornTipPos = [0, 0, 0.52 * S];
    for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI * 2) / 3 + Math.PI / 6;
        makeStrutBetween(
            `radar_horn_strut_${k + 1}`,
            [Math.cos(a) * L.rDish * 0.72, Math.sin(a) * L.rDish * 0.72, 0.14 * S],
            hornTipPos,
            0.020 * S,
            matMetal,
            { parent: dishOffset, embed: 0.02 * S }
        );
    }
    const hornHead = makeMesh(
        'radar_feed_horn',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.06 * S],
            [0.08 * S, -0.04 * S],
            [0.09 * S, 0.06 * S],
            [0.05 * S, 0.10 * S],
            [0, 0.10 * S]
        ], lodSeg(10, 8))),
        matBrass
    );
    hornHead.rotation.x = Math.PI * 0.5;
    hornHead.position.set(0, 0, 0.52 * S);
    dishOffset.add(hornHead);

    const hornBeacon = makeMesh(
        'radar_beacon_tip',
        makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.03 * S, 1, 2.4),
        matCore,
        false
    );
    hornBeacon.position.set(0, 0, 0.62 * S);
    dishOffset.add(hornBeacon);

    // 8. Hero Asymmetry: Toggleable Cryo-Reactor Annex & Low-Profile Comms Mast (`hasReactorAnnex`)
    let annexBase = null;
    if (hasReactorAnnex) {
        const annexX = L.wallX + L.wallW * 0.5 + 0.52 * S;
        const annexW = 1.02 * S;
        const annexD = 2.15 * S;

        annexBase = markNamedPart(makeMesh(
            'lab_reactor_annex_base',
            bakeConvexEdgeHighlight(makeRoundedBox(annexW, 0.44 * S, annexD, 0.05 * S, 2, 2.5)),
            matArmor
        ));
        annexBase.position.set(annexX, padTopY + 0.20 * S, -0.05 * S);
        animGroup.add(annexBase);

        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTank, 0],
            [L.rTank, L.tankH * 0.84],
            [L.rTank * 0.72, L.tankH * 0.94],
            [L.rTank * 0.42, L.tankH],
            [0, L.tankH]
        ], lodSeg(14, 10)));

        const tankZList = [-0.52 * S, 0.42 * S];
        for (const [ti, tz] of tankZList.entries()) {
            const tank = markNamedPart(makeMesh(`lab_cryo_tank_${ti + 1}`, tankGeo, matMetal));
            tank.position.set(annexX, padTopY + 0.36 * S, tz);
            animGroup.add(tank);

            // Chunky faction clamp band around tank
            const clampBand = makeMesh(
                `lab_tank_band_${ti + 1}`,
                makeLatheProfile([
                    [0, 0],
                    [L.rTank + 0.04 * S, 0],
                    [L.rTank + 0.04 * S, 0.16 * S],
                    [0, 0.16 * S]
                ], lodSeg(14, 10)),
                matFaction
            );
            clampBand.position.set(annexX, padTopY + 0.94 * S, tz);
            animGroup.add(clampBand);

            // Vertical glowing coolant level gauge facing +X
            const gauge = makeMesh(
                `lab_tank_gauge_${ti + 1}`,
                makeRoundedBox(0.06 * S, 0.72 * S, 0.12 * S, 0.015 * S, 1, 2.5),
                matCore,
                false
            );
            gauge.position.set(annexX + L.rTank + 0.01 * S, padTopY + 1.02 * S, tz);
            animGroup.add(gauge);
        }
        tankGeo.dispose();

        // Overhead manifold header & curved conduit bridging into main hull
        const headerBar = makeMesh(
            'lab_annex_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 1.38 * S, 0.04 * S, 2, 2.5)),
            matArmor
        );
        headerBar.position.set(annexX, padTopY + 0.36 * S + L.tankH + 0.06 * S, -0.05 * S);
        animGroup.add(headerBar);

        const bridgePipe = markNamedPart(makeMesh(
            'lab_annex_conduit_bridge',
            makeTaperedTube([
                [annexX, padTopY + 0.36 * S + L.tankH + 0.10 * S, -0.05 * S],
                [annexX - 0.18 * S, padTopY + 0.36 * S + L.tankH + 0.24 * S, -0.05 * S],
                [L.wallX + L.wallW * 0.44, padTopY + 0.36 * S + L.tankH + 0.10 * S, -0.05 * S]
            ], L.rPipe * 1.15, lodSeg(12, 8), lodSeg(8, 6)),
            matBrass
        ));
        animGroup.add(bridgePipe);

        // Low-profile side comms mast on right (-X) plinth edge, strictly below radarYawY
        const mastX = -(L.plinthW * 0.5 - 0.42 * S);
        const mastZ = -0.82 * S;
        const mastBase = makeMesh(
            'lab_comms_mast_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.30 * S, 0.34 * S, 0.04 * S, 2, 2.5)),
            matArmor
        );
        mastBase.position.set(mastX, padTopY + 0.12 * S, mastZ);
        animGroup.add(mastBase);

        const mastTopY = Math.min(wallTopY + 0.22 * S, radarYawY - 0.32 * S);
        makeStrutBetween(
            'lab_comms_mast_pole',
            [mastX, padTopY + 0.22 * S, mastZ],
            [mastX, mastTopY, mastZ],
            [0.05 * S, 0.03 * S],
            matMetal,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'lab_comms_mast_brace',
            [L.wallX - L.wallW * 0.46, wallBaseY + 1.25 * S, mastZ],
            [mastX, wallBaseY + 1.25 * S, mastZ],
            0.035 * S,
            matArmor,
            { parent: animGroup, embed: 0.03 * S }
        );
        const mastBeacon = makeMesh(
            'lab_comms_beacon',
            makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.03 * S, 1, 2.4),
            matCore,
            false
        );
        mastBeacon.position.set(mastX, mastTopY + 0.05 * S, mastZ);
        animGroup.add(mastBeacon);
    }

    // 9. Standard Sockets (Building Bounded-Autonomy + Rotary Mechanism Contracts)
    addSocket('front_entry', animGroup, [doorX, padTopY, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [coreX, domeCapTopY + 0.09 * S, coreZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('port_a', animGroup, [
        hasReactorAnnex ? (L.wallX + L.wallW * 0.5 + 1.04 * S) : (L.wallX + L.wallW * 0.5 + 0.04 * S),
        padTopY + 0.68 * S,
        -0.05 * S
    ], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [
        L.wallX - L.wallW * 0.5 - 0.04 * S,
        padTopY + 0.68 * S,
        -0.38 * S
    ], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    // 10. Analytical Colliders (1-6 primitives)
    addAutoCollider(plinth, { name: 'col_lab_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainHull, roofDeck, domeMesh], { name: 'col_lab_hull', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_lab_radar', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    if (annexBase) {
        addAutoCollider(annexBase, { name: 'col_lab_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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