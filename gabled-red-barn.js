// Asset: gabled_red_barn | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-chibi diorama gabled red barn with X-braced double doors, hayloft hoist, cupola & grain silo.
export const meta = {
    id: 'gabled_red_barn',
    name: 'Gabled Red Barn',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barn', 'farm', 'rural', 'gable_roof', 'silo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'harvest_ochre', 'weathered_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.35 },
        roofPitch: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.6, step: 0.15 },
        hasSiloAndCupola: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Barn', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 4.6, roofPitch: 2.1, hasSiloAndCupola: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Hay Shed', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 4.0, roofPitch: 1.7, hasSiloAndCupola: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Barn', values: { colorway: 'harvest_ochre', accentColor: '', footprintWidth: 5.4, roofPitch: 2.6, hasSiloAndCupola: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Barn', values: { colorway: 'classic_red', accentColor: '#FF9E2C', footprintWidth: 4.95, roofPitch: 2.25, hasSiloAndCupola: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cedar Stock Barn', values: { colorway: 'weathered_cedar', accentColor: '#FFBE42', footprintWidth: 5.05, roofPitch: 2.4, hasSiloAndCupola: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_farm_windmill', 'tractor_hay_wagon', 'timber_water_trough', 'stacked_hay_bales'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'harvest_ochre', 'weathered_cedar'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.4, 4.6);
    const roofPitch = clamp(options.roofPitch, 1.7, 2.6, 2.1);
    const hasSiloAndCupola = options.hasSiloAndCupola !== undefined ? Boolean(options.hasSiloAndCupola) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofPitch, hasSiloAndCupola, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red: { barn: '#B8322E', trim: '#F4EDE0', roof: '#3D4450', silo: '#C8B9A2', dome: '#6A7582', glow: '#FF9E2C' },
        harvest_ochre: { barn: '#C67E2C', trim: '#F6F0E4', roof: '#463E3A', silo: '#D2C5AE', dome: '#5D6B5E', glow: '#FFB838' },
        weathered_cedar: { barn: '#8A4E36', trim: '#EBE1CE', roof: '#3B4F46', silo: '#B8A890', dome: '#5A636E', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.92, 0.96, 0.94);
    const rSilo = 0.78 * S;
    const siloX = -(footprintWidth * 0.5 * S + rSilo + 0.22 * S);
    const siloZ = -0.55 * S;
    const plinthOffsetX = hasSiloAndCupola ? -0.68 * S : 0;
    const plinthW = (footprintWidth + (hasSiloAndCupola ? 3.15 : 1.55)) * S;

    const L = strictLayout({
        S,
        wallTaper,
        hasSiloAndCupola,
        plinthW,
        plinthH: 0.26 * S,
        plinthD: 6.25 * S,
        plinthOffsetX,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 4.55 * S,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 5.35 * S,
        pitchH: roofPitch * S,
        roofThick: 0.16 * S,
        roofSag: 0.08 * S,
        rSilo,
        siloX,
        siloZ,
        siloH: (2.65 + roofPitch * 0.85) * S,
        rBarrel: 0.22 * S,
        rPulley: 0.14 * S,
        rBulb: 0.085 * S
    });

    const matBarn = makeMat('mat_barn_red', 'primary_surface', {
        color: pal.barn, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_barn_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.02, microKind: 'wood'
    });
    const matRoof = makeMat('mat_barn_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.54, metalness: 0.14, microKind: 'roof_tiles'
    });
    const matStone = makeMat('mat_barn_stone', 'stone_mineral', {
        color: '#7A8088', roughness: 0.88, metalness: 0.02
    });
    const matWood = makeMat('mat_barn_wood', 'wood_natural', {
        color: '#8C5C34', roughness: 0.76, metalness: 0.02
    });
    const matSilo = makeMat('mat_barn_silo', 'stone_mineral', {
        color: pal.silo, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matDome = makeMat('mat_barn_silo_dome', 'metal_hardware', {
        color: pal.dome, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matHay = makeMat('mat_barn_hay', 'cloth_accent', {
        color: '#E0B44A', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', {
        color: '#363C44', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_barn_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_barn_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_barn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const starDecalMat = makeCanvasDecal('mat_barn_star_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44, rInner = w * 0.18;
        ctx2d.fillStyle = pal.barn;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#F4EDE0';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? rOuter : rInner;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F4EDE0';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    const signDecalMat = makeCanvasDecal('mat_barn_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#6E4726';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F4EDE0';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F4EDE0';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RED BARN', w * 0.5, h * 0.40, w - 72);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('EST. 1894', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_red) matByName.mat_barn_red.color.set(p.barn);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_roof) matByName.mat_barn_roof.color.set(p.roof);
        if (matByName.mat_barn_silo) matByName.mat_barn_silo.color.set(p.silo);
        if (matByName.mat_barn_silo_dome) matByName.mat_barn_silo_dome.color.set(p.dome);
        if (matByName.mat_barn_glow) {
            matByName.mat_barn_glow.color.set(g);
            setDayEmissive(matByName.mat_barn_glow, g, 0.22);
            setNightEmissive(matByName.mat_barn_glow, g, 1.50);
        }
    });

    // --- 1. Diorama Plinth (Stone Base + Inset Grass Meadow Cap) ---
    const plinthBase = markNamedPart(makeMesh('barn_plinth_base', makeRoundedBox(L.plinthW, L.plinthH * 0.78, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinthBase.position.set(L.plinthOffsetX, L.plinthH * 0.39, 0);
    animGroup.add(plinthBase);

    const plinthGrass = makeMesh('barn_plinth_grass', makeRoundedBox(L.plinthW - 0.14 * S, L.plinthH * 0.34, L.plinthD - 0.14 * S, 0.06 * S, 2, 2.4), matGrass);
    plinthGrass.position.set(L.plinthOffsetX, L.plinthH - L.plinthH * 0.17, 0);
    animGroup.add(plinthGrass);

    // --- 2. Primary Barn Body, Stone Dado & Corner Trim ---
    const wallBaseY = L.plinthH - 0.02 * S;
    const barnBodyGroup = makeGroup('barn_main_structure');
    animGroup.add(barnBodyGroup);

    const wallMesh = markNamedPart(makeMesh('barn_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matBarn));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    barnBodyGroup.add(wallMesh);

    const stoneDado = makeMesh('barn_stone_foundation', makeRoundedBox(L.wallW + 0.10 * S, 0.48 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + 0.24 * S, 0);
    barnBodyGroup.add(stoneDado);

    const trimCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.wallH + 0.04 * S, 0.18 * S, 0.028 * S, 1, 2.6));
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const midTaper = 1 - (1 - L.wallTaper) * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trimCornerGeo, matTrim);
            post.position.set(sx * (L.wallW * 0.5 * midTaper + 0.01 * S), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.5 * midTaper + 0.01 * S));
            post.rotation.set(-sz * slopeZ, 0, sx * slopeX);
            barnBodyGroup.add(post);
        }
    }
    trimCornerGeo.dispose();

    // --- 3. Flared Gable Roof (Ridge Along Z) & Front/Back Gable Walls ---
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('barn_gabled_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh('barn_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, L.roofD + 0.18 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeCap.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeCap);

    const gHalfW = L.wallW * 0.5 * L.wallTaper;
    const gablePts = [[-gHalfW, -0.04 * S]];
    for (let k = 0; k <= 10; k++) {
        const gx = -gHalfW + (k / 10) * gHalfW * 2;
        const gy = evalFlaredRoofY(gx, L.wallD * 0.47, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.03 * S;
        gablePts.push([gx, gy]);
    }
    gablePts.push([gHalfW, -0.04 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.22 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const gableZOff = L.wallD * 0.5 * L.wallTaper - 0.11 * S;
    const frontGable = markNamedPart(makeMesh('barn_gable_front', gableGeo, matBarn));
    frontGable.position.set(0, roofBaseY, gableZOff);
    const backGable = makeMesh('barn_gable_back', gableGeo, matBarn);
    backGable.position.set(0, roofBaseY, -gableZOff);
    barnBodyGroup.add(frontGable, backGable);
    gableGeo.dispose();

    // Crisp white gable verge / bargeboard trim along front and back eaves
    const eaveY = evalFlaredRoofY(L.roofW * 0.5, L.roofD * 0.48, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z');
    for (const sz of [-1, 1]) {
        const zEdge = sz * (L.roofD * 0.5 - 0.04 * S);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `bargeboard_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                [0, roofBaseY + L.pitchH + 0.01 * S, zEdge],
                [sx * (L.roofW * 0.5), roofBaseY + eaveY - 0.02 * S, zEdge],
                0.055 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }

    // --- 4. Front Double X-Braced Barn Doors (+Z) ---
    const doorW = 1.76 * S;
    const doorH = 1.98 * S;
    const doorBaseY = wallBaseY + 0.04 * S;
    const doorZ = L.wallD * 0.5 + 0.02 * S;

    const doorFrame = markNamedPart(makeMesh('barn_front_door_frame', makeRecessedPanel(doorW + 0.24 * S, doorH + 0.16 * S, 0.26 * S, 0.12 * S, 0.20 * S, 0.02 * S), matTrim));
    doorFrame.position.set(0, doorBaseY + doorH * 0.5 + 0.04 * S, doorZ);
    animGroup.add(doorFrame);

    const doorStep = makeMesh('barn_entry_threshold', makeRoundedBox(doorW + 0.46 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.5), matStone);
    doorStep.position.set(0, L.plinthH + 0.04 * S, doorZ + 0.20 * S);
    animGroup.add(doorStep);

    const leafW = doorW * 0.48;
    const leafGeo = makeRoundedBox(leafW, doorH - 0.06 * S, 0.08 * S, 0.016 * S, 1, 2.5);
    const leafCenterY = doorBaseY + doorH * 0.5;
    const leafFrontZ = doorZ + 0.04 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * (leafW * 0.5 + 0.02 * S);
        const leaf = markNamedPart(makeMesh(`barn_door_leaf_${tag}`, leafGeo, matBarn));
        leaf.position.set(lx, leafCenterY, doorZ - 0.01 * S);
        animGroup.add(leaf);

        // White X-brace struts proud of door face
        const bx = leafW * 0.42, by = (doorH - 0.16 * S) * 0.44;
        makeStrutBetween(`door_xbrace_a_${tag}`, [lx - bx, leafCenterY - by, leafFrontZ], [lx + bx, leafCenterY + by, leafFrontZ], 0.036 * S, matTrim, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween(`door_xbrace_b_${tag}`, [lx - bx, leafCenterY + by, leafFrontZ], [lx + bx, leafCenterY - by, leafFrontZ], 0.036 * S, matTrim, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween(`door_midrail_${tag}`, [lx - bx, leafCenterY, leafFrontZ + 0.012 * S], [lx + bx, leafCenterY, leafFrontZ + 0.012 * S], 0.038 * S, matTrim, { parent: animGroup, embed: 0.01 * S });

        // Forged iron strap hinges & pull handle
        for (const hy of [-0.58 * S, 0.58 * S]) {
            const hinge = makeMesh(`door_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.32 * S, 0.065 * S, 0.03 * S, 0.01 * S, 1, 2.5), matIron);
            hinge.position.set(lx + sgn * (leafW * 0.34), leafCenterY + hy, leafFrontZ + 0.02 * S);
            animGroup.add(hinge);
        }
        const handle = makeMesh(`door_handle_${tag}`, makeRoundedBox(0.05 * S, 0.18 * S, 0.06 * S, 0.012 * S, 1, 2.4), matIron);
        handle.position.set(lx - sgn * (leafW * 0.36), leafCenterY - 0.08 * S, leafFrontZ + 0.035 * S);
        animGroup.add(handle);
    }
    leafGeo.dispose();

    // --- 5. Front Hayloft Door, Hoist Beam, Pulley & Folk-Art Barn Star ---
    const loftY = roofBaseY + L.pitchH * 0.30;
    const loftZ = gableZOff + 0.14 * S;
    const loftFrame = markNamedPart(makeMesh('barn_hayloft_frame', makeRecessedPanel(0.96 * S, 0.90 * S, 0.18 * S, 0.09 * S, 0.12 * S, 0.016 * S), matTrim));
    loftFrame.position.set(0, loftY, loftZ);
    animGroup.add(loftFrame);

    const loftGlass = makeMesh('barn_hayloft_glow', makeRoundedBox(0.74 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    loftGlass.position.set(0, loftY, loftZ + 0.01 * S);
    animGroup.add(loftGlass);

    const shutterGeo = makeRoundedBox(0.38 * S, 0.78 * S, 0.06 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sh = makeMesh(`hayloft_shutter_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matBarn);
        sh.position.set(sgn * 0.66 * S, loftY, loftZ + 0.10 * S);
        sh.rotation.y = -sgn * 0.42;
        animGroup.add(sh);
    }
    shutterGeo.dispose();

    // Hoist beam + iron pulley + rope
    const hoistY = roofBaseY + L.pitchH * 0.78;
    const hoistBeam = markNamedPart(makeMesh('barn_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.92 * S, 0.028 * S, 1, 2.5)), matWood));
    hoistBeam.position.set(0, hoistY, gableZOff + 0.36 * S);
    animGroup.add(hoistBeam);

    const pulleyGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rPulley, -0.04 * S], [L.rPulley * 0.78, 0], [L.rPulley, 0.04 * S], [0, 0.04 * S]
    ], 14);
    const pulleyWheel = makeMesh('barn_hoist_pulley', pulleyGeo, matIron);
    pulleyWheel.position.set(0, hoistY - 0.16 * S, gableZOff + 0.70 * S);
    pulleyWheel.rotation.z = Math.PI * 0.5;
    animGroup.add(pulleyWheel);
    makeStrutBetween('hoist_bracket', [0, hoistY - 0.02 * S, gableZOff + 0.70 * S], [0, hoistY - 0.18 * S, gableZOff + 0.70 * S], 0.025 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const hoistRope = makeMesh('barn_hoist_rope', makeTaperedTube([
        [0, hoistY - 0.16 * S, gableZOff + 0.70 * S],
        [0.02 * S, hoistY - 0.56 * S, gableZOff + 0.72 * S],
        [0, hoistY - 0.92 * S, gableZOff + 0.70 * S]
    ], 0.022 * S, 8, 6), matHay);
    animGroup.add(hoistRope);

    // Circular folk-art barn star medallion mounted cleanly on front gable
    const starPlaque = makeMesh('barn_star_plaque', makeLatheProfile([
        [0, -0.03 * S], [0.28 * S, -0.03 * S], [0.28 * S, 0.03 * S], [0, 0.03 * S]
    ], 18), matTrim);
    starPlaque.rotation.x = Math.PI * 0.5;
    starPlaque.position.set(0, roofBaseY + L.pitchH * 0.58, gableZOff + 0.12 * S);
    animGroup.add(starPlaque);
    mountSurfaceDecal('barn_star_decal', starPlaque, starDecalMat, [0.50 * S, 0.50 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // --- 6. Side & Rear Windows + Rear Loading Door ---
    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);

    const sideWins = [
        [1, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.95 * S, Math.PI * 0.5, -slopeX],
        [2, L.wallW * 0.5 * taperAtWin + 0.02 * S, -0.95 * S, Math.PI * 0.5, -slopeX],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 1.15 * S, -Math.PI * 0.5, -slopeX]
    ];
    if (!hasSiloAndCupola) {
        sideWins.push([4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), -0.95 * S, -Math.PI * 0.5, -slopeX]);
    }
    for (const [wi, wx, wz, ry, tilt] of sideWins) {
        const wf = makeMesh(`barn_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barn_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`barn_win_sill_${wi}`, winSillGeo, matTrim);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // Rear loading door & rear loft window (-Z) for rich back_34 detail
    const rearDoor = makeMesh('barn_rear_door', makeRecessedPanel(1.36 * S, 1.72 * S, 0.22 * S, 0.10 * S, 0.15 * S, 0.018 * S), matTrim);
    rearDoor.position.set(0, wallBaseY + 0.90 * S, -(L.wallD * 0.5 + 0.01 * S));
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    const rearLeaf = makeMesh('barn_rear_door_leaf', makeRoundedBox(1.12 * S, 1.48 * S, 0.08 * S, 0.015 * S, 1, 2.5), matWood);
    rearLeaf.position.set(0, wallBaseY + 0.90 * S, -(L.wallD * 0.5 + 0.03 * S));
    animGroup.add(rearLeaf);

    const rearLoftFrame = makeMesh('barn_rear_loft_frame', makeRecessedPanel(0.84 * S, 0.80 * S, 0.16 * S, 0.08 * S, 0.10 * S, 0.014 * S), matTrim);
    rearLoftFrame.position.set(0, loftY, -(gableZOff + 0.13 * S));
    rearLoftFrame.rotation.y = Math.PI;
    const rearLoftGlow = makeMesh('barn_rear_loft_glow', makeRoundedBox(0.64 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rearLoftGlow.position.set(0, loftY, -(gableZOff + 0.15 * S));
    animGroup.add(rearLoftFrame, rearLoftGlow);

    // --- 7. Hero Asymmetry: Lantern + Hanging Signboard (-X front) & Hay Bales + Barrel (+X front) ---
    const lanternX = -(doorW * 0.5 + 0.44 * S);
    const lanternY = wallBaseY + 2.02 * S;
    const lanternZ = L.wallD * 0.5 * taperAtWin;
    const lanternArm = makeMesh('barn_lantern_arm', makeTaperedTube([
        [lanternX, lanternY, lanternZ - 0.04 * S],
        [lanternX, lanternY + 0.18 * S, lanternZ + 0.24 * S],
        [lanternX, lanternY + 0.04 * S, lanternZ + 0.40 * S]
    ], 0.028 * S, 10, 6), matIron);
    const lanternShade = makeMesh('barn_lantern_shade', makeLatheProfile([
        [0, 0.10 * S], [0.06 * S, 0.09 * S], [0.18 * S, 0], [0.15 * S, -0.02 * S], [0, 0.06 * S]
    ], 12), matIron);
    lanternShade.position.set(lanternX, lanternY - 0.02 * S, lanternZ + 0.40 * S);
    const lanternBulb = markNamedPart(makeMesh('barn_lantern_bulb', makeSmoothBlob(L.rBulb, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false));
    lanternBulb.position.set(lanternX, lanternY - 0.07 * S, lanternZ + 0.40 * S);
    animGroup.add(lanternArm, lanternShade, lanternBulb);

    // Hanging wooden farm signboard with twin iron chains
    const signX = doorW * 0.5 + 0.56 * S;
    const signBracketY = wallBaseY + 2.06 * S;
    const signZ = L.wallD * 0.5 + 0.28 * S;
    makeStrutBetween('sign_wall_arm', [signX, signBracketY, L.wallD * 0.5 * taperAtWin - 0.03 * S], [signX, signBracketY, signZ + 0.34 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const signBoard = markNamedPart(makeMesh('barn_sign_board', makeRoundedBox(0.76 * S, 0.38 * S, 0.08 * S, 0.018 * S, 2, 2.5), matWood));
    signBoard.position.set(signX, signBracketY - 0.40 * S, signZ + 0.14 * S);
    animGroup.add(signBoard);
    for (const dx of [-0.24 * S, 0.24 * S]) {
        makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, signBracketY, signZ + 0.14 * S], [signX + dx, signBracketY - 0.21 * S, signZ + 0.14 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    makeStrutBetween('sign_crossbar', [signX - 0.30 * S, signBracketY, signZ + 0.14 * S], [signX + 0.30 * S, signBracketY, signZ + 0.14 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    mountSurfaceDecal('barn_sign_face', signBoard, signDecalMat, [0.68 * S, 0.32 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Grounded hay bales & wooden barrel clamped strictly inside plinth (+X front-left)
    const baleGeo = makeRoundedBox(0.86 * S, 0.44 * S, 0.52 * S, 0.06 * S, 2, 2.35);
    const baleBaseX = L.wallW * 0.5 - 0.58 * S;
    const baleBaseZ = L.wallD * 0.5 + 0.44 * S;
    const bale1 = markNamedPart(makeMesh('barn_hay_bale_1', baleGeo, matHay));
    bale1.position.set(baleBaseX, L.plinthH + 0.20 * S, baleBaseZ);
    bale1.rotation.y = 0.08 + (rand() - 0.5) * 0.06;
    const bale2 = makeMesh('barn_hay_bale_2', baleGeo, matHay);
    bale2.position.set(baleBaseX - 0.08 * S, L.plinthH + 0.62 * S, baleBaseZ - 0.04 * S);
    bale2.rotation.y = -0.14 + (rand() - 0.5) * 0.06;
    animGroup.add(bale1, bale2);
    baleGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.86, 0], [L.rBarrel, 0.24 * S], [L.rBarrel, 0.46 * S], [L.rBarrel * 0.86, 0.70 * S], [0, 0.70 * S]
    ], 14);
    const barrel = markNamedPart(makeMesh('barn_rain_barrel', barrelGeo, matWood));
    barrel.position.set(L.wallW * 0.5 + 0.30 * S, L.plinthH - 0.02 * S, L.wallD * 0.5 - 0.38 * S);
    animGroup.add(barrel);
    const hoopGeo = makeLatheProfile([
        [L.rBarrel * 0.96, -0.022 * S], [L.rBarrel * 1.03, -0.022 * S], [L.rBarrel * 1.03, 0.022 * S], [L.rBarrel * 0.96, 0.022 * S]
    ], 14);
    for (const hy of [0.16 * S, 0.52 * S]) {
        const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 't' : 'b'}`, hoopGeo, matIron);
        hoop.position.set(barrel.position.x, L.plinthH + hy, barrel.position.z);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Cloud-puff diorama meadow bushes clamped inside plinth
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.28, scaleY: 0.82, scaleZ: 1.12 });
    const bushCoords = [
        [1, -(doorW * 0.5 + 0.68 * S), L.wallD * 0.5 + 0.42 * S],
        [2, L.wallW * 0.5 + 0.34 * S, -L.wallD * 0.5 + 0.32 * S],
        [3, -(L.wallW * 0.5 - 0.52 * S), -(L.wallD * 0.5 + 0.36 * S)]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const bush = makeMesh(`barn_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // --- 8. Structure Toggle: Rooftop Ventilated Cupola & Side Grain Silo ---
    let siloGroup = null;
    if (hasSiloAndCupola) {
        // Rooftop cupola seated into roof ridge
        const cupY = roofBaseY + L.pitchH - 0.08 * S;
        const cupBase = markNamedPart(makeMesh('barn_cupola_base', makeRoundedBox(0.92 * S, 0.68 * S, 0.92 * S, 0.04 * S, 2, 2.5), matTrim));
        cupBase.position.set(0, cupY + 0.34 * S, 0);
        animGroup.add(cupBase);

        const louverGeo = makeRecessedPanel(0.56 * S, 0.42 * S, 0.10 * S, 0.06 * S, 0.06 * S, 0.01 * S);
        for (const [li, lx, lz, ry] of [
            [1, 0, 0.44 * S, 0], [2, 0, -0.44 * S, Math.PI],
            [3, 0.44 * S, 0, Math.PI * 0.5], [4, -0.44 * S, 0, -Math.PI * 0.5]
        ]) {
            const lv = makeMesh(`cupola_louver_${li}`, louverGeo, matIron);
            lv.position.set(lx, cupY + 0.38 * S, lz);
            lv.rotation.y = ry;
            animGroup.add(lv);
        }
        louverGeo.dispose();

        const cupRoof = makeMesh('barn_cupola_roof', makeFlaredRoof(1.22 * S, 0.54 * S, 1.22 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
        cupRoof.position.set(0, cupY + 0.64 * S, 0);
        animGroup.add(cupRoof);

        // Brass weathervane finial on cupola peak
        const vaneBaseY = cupY + 1.18 * S;
        makeStrutBetween('weathervane_spindle', [0, vaneBaseY - 0.06 * S, 0], [0, vaneBaseY + 0.46 * S, 0], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('weathervane_cross_x', [-0.22 * S, vaneBaseY + 0.22 * S, 0], [0.22 * S, vaneBaseY + 0.22 * S, 0], 0.014 * S, matBrass, { parent: animGroup });
        makeStrutBetween('weathervane_cross_z', [0, vaneBaseY + 0.22 * S, -0.22 * S], [0, vaneBaseY + 0.22 * S, 0.22 * S], 0.014 * S, matBrass, { parent: animGroup });
        const vaneArrow = makeMesh('weathervane_arrow', makeBeveledExtrude([
            [-0.28 * S, -0.02 * S], [0.16 * S, -0.02 * S], [0.16 * S, -0.08 * S],
            [0.32 * S, 0.01 * S], [0.16 * S, 0.10 * S], [0.16 * S, 0.04 * S],
            [-0.20 * S, 0.04 * S], [-0.28 * S, 0.10 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'x' }), matBrass);
        vaneArrow.position.set(0, vaneBaseY + 0.36 * S, 0);
        vaneArrow.rotation.y = 0.55;
        animGroup.add(vaneArrow);

        // Side Grain Silo (-X) with iron tension hoops, galvanized dome & covered grain chute
        siloGroup = makeGroup('barn_grain_silo_group');
        animGroup.add(siloGroup);

        const siloDrumGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 1.04, 0], [L.rSilo * 1.02, 0.35 * S],
            [L.rSilo, L.siloH * 0.5], [L.rSilo * 0.96, L.siloH], [0, L.siloH]
        ], 20);
        const siloDrum = markNamedPart(makeMesh('barn_silo_drum', siloDrumGeo, matSilo));
        siloDrum.position.set(L.siloX, wallBaseY, L.siloZ);
        siloGroup.add(siloDrum);

        const domePts = [[0, L.rSilo * 0.88]];
        for (let di = 1; di <= 7; di++) {
            const a = (di / 7) * Math.PI * 0.5;
            domePts.push([Math.sin(a) * L.rSilo * 1.02, Math.cos(a) * L.rSilo * 0.88]);
        }
        domePts.push([0, 0]);
        const siloDome = markNamedPart(makeMesh('barn_silo_dome', makeLatheProfile(domePts, 20), matDome));
        siloDome.position.set(L.siloX, wallBaseY + L.siloH - 0.04 * S, L.siloZ);
        siloGroup.add(siloDome);

        const siloHoopGeo = makeLatheProfile([
            [L.rSilo * 0.96, -0.028 * S], [L.rSilo * 1.03, -0.028 * S],
            [L.rSilo * 1.03, 0.028 * S], [L.rSilo * 0.96, 0.028 * S]
        ], 20);
        for (let hi = 0; hi < 4; hi++) {
            const hy = wallBaseY + (0.65 + hi * ((L.siloH - 1.1 * S) / 3)) * S;
            const shoop = makeMesh(`silo_hoop_${hi + 1}`, siloHoopGeo, matIron);
            shoop.position.set(L.siloX, hy, L.siloZ);
            siloGroup.add(shoop);
        }
        siloHoopGeo.dispose();

        // Covered timber grain chute bridging silo to barn wall
        const chute = makeMesh('silo_grain_chute', makeRoundedBox(0.68 * S, 0.72 * S, 0.62 * S, 0.03 * S, 2, 2.5), matBarn);
        chute.position.set(-(L.wallW * 0.5 + 0.14 * S), wallBaseY + L.wallH * 0.62, L.siloZ);
        siloGroup.add(chute);

        // Iron access ladder on front (+Z) face of silo
        const ladZ = L.siloZ + L.rSilo + 0.06 * S;
        for (const dx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`silo_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [L.siloX + dx, wallBaseY + 0.18 * S, ladZ], [L.siloX + dx, wallBaseY + L.siloH - 0.20 * S, ladZ], 0.018 * S, matIron, { parent: siloGroup, embed: 0.02 * S });
        }
        for (let ri = 0; ri < 7; ri++) {
            const ry = wallBaseY + 0.42 * S + ri * ((L.siloH - 0.85 * S) / 6);
            makeStrutBetween(`silo_ladder_rung_${ri + 1}`, [L.siloX - 0.14 * S, ry, ladZ], [L.siloX + 0.14 * S, ry, ladZ], 0.014 * S, matIron, { parent: siloGroup, embed: 0.01 * S });
        }
    }

    // --- 9. Sockets & Analytical Physics Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, doorZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + (hasSiloAndCupola ? 1.62 * S : 0.18 * S), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [lanternX, wallBaseY + 1.35 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(barnBodyGroup, { name: 'col_barn_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const slopeAngle = Math.atan2(L.pitchH, L.roofW * 0.5);
    const slopeLen = Math.hypot(L.roofW * 0.5, L.pitchH);
    addCollider({
        name: 'col_roof_slope_l', type: 'box', parentNode: animGroup,
        center: [L.roofW * 0.25, roofBaseY + L.pitchH * 0.5, 0],
        rot: [0, 0, -slopeAngle],
        halfExtents: [slopeLen * 0.52, L.roofThick * 0.65, L.roofD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_r', type: 'box', parentNode: animGroup,
        center: [-L.roofW * 0.25, roofBaseY + L.pitchH * 0.5, 0],
        rot: [0, 0, slopeAngle],
        halfExtents: [slopeLen * 0.52, L.roofThick * 0.65, L.roofD * 0.5],
        layer: 'architecture'
    });
    if (siloGroup) {
        addAutoCollider(siloGroup, { name: 'col_barn_silo', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}