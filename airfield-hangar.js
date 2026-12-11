// Asset: airfield_hangar | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Articulated Prismatic Hangar Doors

export const meta = {
    id: 'airfield_hangar',
    name: 'Airfield Hangar',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 12.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'aircraft_bay', 'night_beacon'],
    sceneTags: ['airfield', 'hangar', 'airport', 'aviation', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aviation_white', options: ['aviation_white', 'tactical_olive', 'vintage_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayWidthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        doorOpen: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.05 },
        hasControlTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Civil Airfield Hangar',
            values: { colorway: 'aviation_white', accentColor: '', bayWidthRatio: 1.0, doorOpen: 0.55, hasControlTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Field Hangar',
            values: { colorway: 'tactical_olive', accentColor: '', bayWidthRatio: 0.88, doorOpen: 0.0, hasControlTower: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Wide-Body Jet Hangar',
            values: { colorway: 'aviation_white', accentColor: '', bayWidthRatio: 1.16, doorOpen: 0.85, hasControlTower: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Ops Hangar',
            values: { colorway: 'vintage_navy', accentColor: '#FF9E2C', bayWidthRatio: 1.04, doorOpen: 0.70, hasControlTower: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Forward Tactical Bay',
            values: { colorway: 'tactical_olive', accentColor: '#00E5FF', bayWidthRatio: 1.08, doorOpen: 0.35, hasControlTower: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airfield_control_tower', 'airport_fuel_tanker', 'propeller_biplane', 'runway_ground_tug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aviation_white', 'tactical_olive', 'vintage_navy'], 'aviation_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayWidthRatio = clamp(options.bayWidthRatio, 0.88, 1.16, 1.0);
    const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.55);
    const hasControlTower = options.hasControlTower !== undefined ? Boolean(options.hasControlTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, bayWidthRatio, doorOpen, hasControlTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aviation_white: { cladding: '#E6ECEF', trim: '#2F6FD6', steel: '#B8C4D0', dark: '#3A414A', concrete: '#8A929B', glow: '#FF5A36', stripe: '#E8B931' },
        tactical_olive: { cladding: '#5F6E59', trim: '#3D483A', steel: '#8F9AA4', dark: '#2E343B', concrete: '#7D8287', glow: '#FF9E2C', stripe: '#D9A72A' },
        vintage_navy: { cladding: '#3B5478', trim: '#C93B4B', steel: '#C2CDD8', dark: '#273140', concrete: '#818A96', glow: '#FF9E2C', stripe: '#F0C43E' }
    };
    const pal = PALETTES[colorway] || PALETTES.aviation_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bayWidthRatio,
        doorOpen,
        hasControlTower,
        apronW: 25.2 * S * bayWidthRatio,
        apronD: 20.6 * S,
        apronH: 0.56 * S,
        hallW: 18.6 * S * bayWidthRatio,
        hallD: 14.8 * S,
        wallH: 7.4 * S,
        wallT: 0.72 * S,
        archH: 4.8 * S,
        roofT: 0.44 * S,
        pierW: 2.35 * S * bayWidthRatio,
        headerH: 2.05 * S,
        doorH: 5.45 * S,
        doorT: 0.34 * S,
        doorOverlap: 0.14 * S,
        towerW: 4.1 * S,
        towerD: 4.4 * S,
        towerShaftH: 13.6 * S,
        cabH: 3.1 * S,
        spireH: 7.2 * S
    });

    const openingW = L.hallW - L.pierW * 2;
    const doorW = openingW * 0.5 + L.doorOverlap;
    const doorSlideMax = Math.max(0.8 * S, openingW * 0.44);
    const hallCenterZ = -1.0 * S;
    const frontZ = hallCenterZ + L.hallD * 0.5;
    const backZ = hallCenterZ - L.hallD * 0.5;
    const baseY = L.apronH;
    const eaveY = baseY + L.wallH;
    const roofPeakY = eaveY + L.archH;

    const matConcrete = makeMat('mat_hangar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCladding = makeMat('mat_hangar_cladding', 'primary_surface', {
        color: pal.cladding, roughness: 0.46, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_hangar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.18, microTexture: true, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_hangar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_hangar_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matStripe = makeMat('mat_hangar_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.78, metalness: 0.02
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBeacon = makeMat('mat_hangar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matBayLight = makeMat('mat_hangar_bay_light', 'emissive_core', {
        color: '#FFE4A8', roughness: 0.14, metalness: 0.06,
        emissive: '#FFE4A8', emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.20, nightEmissive: '#FFE4A8', nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aviation_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_cladding) matByName.mat_hangar_cladding.color.set(p.cladding);
        if (matByName.mat_hangar_trim) matByName.mat_hangar_trim.color.set(p.trim);
        if (matByName.mat_hangar_steel) matByName.mat_hangar_steel.color.set(p.steel);
        if (matByName.mat_hangar_dark) matByName.mat_hangar_dark.color.set(p.dark);
        if (matByName.mat_hangar_concrete) matByName.mat_hangar_concrete.color.set(p.concrete);
        if (matByName.mat_hangar_stripe) matByName.mat_hangar_stripe.color.set(p.stripe);
        if (matByName.mat_hangar_beacon) {
            matByName.mat_hangar_beacon.color.set(g);
            setDayEmissive(matByName.mat_hangar_beacon, g, 0.35);
            setNightEmissive(matByName.mat_hangar_beacon, g, 1.85);
        }
        if (matByName.mat_hangar_bay_light) {
            setDayEmissive(matByName.mat_hangar_bay_light, '#FFE4A8', 0.20);
            setNightEmissive(matByName.mat_hangar_bay_light, '#FFE4A8', 1.55);
        }
    });

    // 1. Concrete Apron, Stepped Curb, Recessed Interior Tarmac & Taxiway Lines
    const apronSkirt = makeMesh('hangar_apron_skirt', makeRoundedBox(L.apronW + 0.72 * S, 0.26 * S, L.apronD + 0.72 * S, 0.08 * S, 2, 2.4), matDark);
    apronSkirt.position.set(0, 0.13 * S, 0);
    animGroup.add(apronSkirt);

    const apron = markNamedPart(makeMesh('hangar_apron_plinth', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.10 * S, 2, 2.45), matConcrete));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const bayFloor = markNamedPart(makeMesh('hangar_bay_floor', makeRoundedBox(L.hallW - L.wallT * 1.4, 0.08 * S, L.hallD - L.wallT * 0.8, 0.03 * S, 1, 2.3), matDark));
    bayFloor.position.set(0, baseY + 0.02 * S, hallCenterZ + 0.12 * S);
    animGroup.add(bayFloor);

    const taxiCenter = makeMesh('hangar_taxi_stripe_center', makeRoundedBox(0.36 * S, 0.04 * S, 11.4 * S, 0.015 * S, 1, 2.2), matStripe, false);
    taxiCenter.position.set(0, baseY + 0.055 * S, frontZ - 1.2 * S);
    animGroup.add(taxiCenter);

    const taxiCross = makeMesh('hangar_taxi_stripe_stop', makeRoundedBox(openingW * 0.72, 0.04 * S, 0.34 * S, 0.015 * S, 1, 2.2), matStripe, false);
    taxiCross.position.set(0, baseY + 0.055 * S, frontZ + 2.2 * S);
    animGroup.add(taxiCross);

    for (const sx of [-1, 1]) {
        const edgeLine = makeMesh(`hangar_taxi_edge_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.04 * S, 5.2 * S, 0.012 * S, 1, 2.2), matStripe, false);
        edgeLine.position.set(sx * (openingW * 0.42), baseY + 0.055 * S, frontZ + 1.8 * S);
        animGroup.add(edgeLine);
    }

    // 2. Main Hangar Shell (True Hollow Interior Bay — Side Walls, Rear Wall, Front Portal Piers & Header)
    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.wallH, L.hallD, 0.08 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const wall = markNamedPart(makeMesh(`hangar_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matCladding));
        wall.position.set(sx * (L.hallW * 0.5 - L.wallT * 0.5), baseY + L.wallH * 0.5 - 0.03 * S, hallCenterZ);
        animGroup.add(wall);

        const dado = makeMesh(`hangar_wall_dado_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.wallT + 0.14 * S, 1.45 * S, L.hallD + 0.14 * S, 0.06 * S, 1, 2.4), matConcrete);
        dado.position.set(sx * (L.hallW * 0.5 - L.wallT * 0.5), baseY + 0.70 * S, hallCenterZ);
        animGroup.add(dado);
    }
    sideWallGeo.dispose();

    const rearWall = markNamedPart(makeMesh('hangar_wall_back', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW - L.wallT * 1.6, L.wallH, L.wallT, 0.08 * S, 2, 2.4)), matCladding));
    rearWall.position.set(0, baseY + L.wallH * 0.5 - 0.03 * S, backZ + L.wallT * 0.5);
    animGroup.add(rearWall);

    const rearDado = makeMesh('hangar_rear_dado', makeRoundedBox(L.hallW - L.wallT * 1.3, 1.45 * S, L.wallT + 0.14 * S, 0.06 * S, 1, 2.4), matConcrete);
    rearDado.position.set(0, baseY + 0.70 * S, backZ + L.wallT * 0.5);
    animGroup.add(rearDado);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.wallH, L.wallT + 0.24 * S, 0.08 * S, 2, 2.45));
    for (const sx of [-1, 1]) {
        const pier = markNamedPart(makeMesh(`hangar_front_pier_${sx > 0 ? 'l' : 'r'}`, pierGeo, matCladding));
        pier.position.set(sx * (L.hallW * 0.5 - L.pierW * 0.5), baseY + L.wallH * 0.5 - 0.03 * S, frontZ - L.wallT * 0.45);
        animGroup.add(pier);

        const bumper = makeMesh(`hangar_pier_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 1.25 * S, 0.36 * S, 0.06 * S, 1, 2.3), matStripe);
        bumper.position.set(sx * (openingW * 0.5 + 0.18 * S), baseY + 0.62 * S, frontZ + 0.06 * S);
        animGroup.add(bumper);
    }
    pierGeo.dispose();

    const frontHeader = markNamedPart(makeMesh('hangar_front_header', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.22 * S, L.headerH, L.wallT + 0.36 * S, 0.09 * S, 2, 2.45)), matTrim));
    frontHeader.position.set(0, eaveY - L.headerH * 0.5 + 0.05 * S, frontZ - L.wallT * 0.42);
    animGroup.add(frontHeader);

    // 512px Hangar Header Signage Decal
    const matHeaderSign = makeCanvasDecal('mat_hangar_header_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(14, 14, w - 28, 18);
        ctx2d.fillRect(14, h - 32, w - 28, 18);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HANGAR 04', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 144, dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.12, nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('hangar_header_plaque', frontHeader, matHeaderSign, [7.6 * S, 1.32 * S], { face: '+z', surfaceOffset: 0.024 * S, parent: animGroup });

    // 3. Sculpted Barrel-Vault Arched Roof, External Steel Ribs, Gable Bulkheads & Interior Trusses
    const buildArchShellPoints = (halfOuter, hOuter, thick, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const ang = Math.PI * (1 - i / segs);
            pts.push([Math.cos(ang) * halfOuter, Math.sin(ang) * hOuter]);
        }
        const halfInner = Math.max(0.5 * S, halfOuter - thick);
        const hInner = Math.max(0.5 * S, hOuter - thick);
        for (let i = segs; i >= 0; i--) {
            const ang = Math.PI * (1 - i / segs);
            pts.push([Math.cos(ang) * halfInner, Math.sin(ang) * hInner]);
        }
        return pts;
    };

    const vaultPts = buildArchShellPoints(L.hallW * 0.5 + 0.28 * S, L.archH, L.roofT, 16);
    const vaultGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vaultPts, L.hallD + 0.96 * S, 0.06 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0 }));
    const roofVault = markNamedPart(makeMesh('hangar_roof_vault', vaultGeo, matCladding));
    roofVault.position.set(0, eaveY - 0.14 * S, hallCenterZ);
    animGroup.add(roofVault);
    vaultGeo.dispose();

    // Front and rear arched gable tympanum walls sealing the vault ends cleanly
    const gablePts = [];
    for (let i = 0; i <= 14; i++) {
        const ang = Math.PI * (1 - i / 14);
        gablePts.push([Math.cos(ang) * (L.hallW * 0.5 - 0.08 * S), Math.sin(ang) * (L.archH - L.roofT * 0.65)]);
    }
    const gableGeo = makeBeveledExtrude(gablePts, 0.36 * S, 0.04 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0 });
    const frontGable = makeMesh('hangar_front_gable', gableGeo, matTrim);
    frontGable.position.set(0, eaveY - 0.10 * S, frontZ - L.wallT * 0.48);
    const rearGable = makeMesh('hangar_rear_gable', gableGeo, matCladding);
    rearGable.position.set(0, eaveY - 0.10 * S, backZ + L.wallT * 0.48);
    animGroup.add(frontGable, rearGable);
    gableGeo.dispose();

    // 5 External Arched Structural Steel Roof Ribs
    const ribPts = buildArchShellPoints(L.hallW * 0.5 + 0.48 * S, L.archH + 0.22 * S, 0.34 * S, 14);
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.36 * S, 0.04 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0 }));
    for (let ri = 0; ri < 5; ri++) {
        const rz = backZ + 0.85 * S + ri * ((L.hallD - 1.7 * S) / 4);
        const rib = makeMesh(`hangar_roof_rib_${ri + 1}`, ribGeo, matSteel);
        rib.position.set(0, eaveY - 0.14 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Longitudinal Roof Ridge Ventilator Monitor
    const ridgeVent = markNamedPart(makeMesh('hangar_roof_ridge_vent', makeRoundedBox(1.85 * S, 0.88 * S, L.hallD * 0.72, 0.08 * S, 2, 2.4, 0.88), matSteel));
    ridgeVent.position.set(0, roofPeakY + 0.28 * S, hallCenterZ);
    animGroup.add(ridgeVent);

    const ridgeCap = makeMesh('hangar_roof_ridge_cap', makeRoundedBox(2.22 * S, 0.22 * S, L.hallD * 0.76, 0.05 * S, 1, 2.4), matTrim);
    ridgeCap.position.set(0, roofPeakY + 0.74 * S, hallCenterZ);
    animGroup.add(ridgeCap);

    // Interior Steel Gantry Trusses & High-Bay Warm Lamps (visible inside open bay!)
    const trussGeo = makeRoundedBox(L.hallW - L.wallT * 1.6, 0.52 * S, 0.42 * S, 0.05 * S, 1, 2.3);
    const lampBoxGeo = makeRoundedBox(0.95 * S, 0.24 * S, 0.55 * S, 0.04 * S, 1, 2.3);
    const lampLensGeo = makeRoundedBox(0.78 * S, 0.10 * S, 0.40 * S, 0.02 * S, 1, 2.2);
    for (let ti = 0; ti < 2; ti++) {
        const tz = hallCenterZ + (ti === 0 ? 2.6 * S : -2.4 * S);
        const truss = makeMesh(`hangar_interior_truss_${ti + 1}`, trussGeo, matSteel);
        truss.position.set(0, eaveY - 0.42 * S, tz);
        animGroup.add(truss);

        for (const lx of [-openingW * 0.28, 0, openingW * 0.28]) {
            const hood = makeMesh(`hangar_bay_lamp_hood_${ti + 1}_${lx > 0 ? 'l' : lx < 0 ? 'r' : 'c'}`, lampBoxGeo, matDark);
            hood.position.set(lx, eaveY - 0.76 * S, tz);
            const lens = makeMesh(`hangar_bay_lamp_lens_${ti + 1}_${lx > 0 ? 'l' : lx < 0 ? 'r' : 'c'}`, lampLensGeo, matBayLight, false);
            lens.position.set(lx, eaveY - 0.89 * S, tz);
            animGroup.add(hood, lens);
        }
    }
    trussGeo.dispose(); lampBoxGeo.dispose(); lampLensGeo.dispose();

    // 4. Articulated Sliding Hangar Doors (`prismatic_slide`) + External Pocket Rails
    const railW = L.hallW + 1.4 * S;
    const doorPlaneZ = frontZ + 0.28 * S;
    const topRail = markNamedPart(makeMesh('hangar_door_rail_top', makeRoundedBox(railW, 0.36 * S, 0.52 * S, 0.05 * S, 1, 2.4), matDark));
    topRail.position.set(0, baseY + L.doorH + 0.16 * S, doorPlaneZ);
    const botRail = makeMesh('hangar_door_rail_bot', makeRoundedBox(railW, 0.14 * S, 0.48 * S, 0.03 * S, 1, 2.3), matDark);
    botRail.position.set(0, baseY + 0.05 * S, doorPlaneZ);
    animGroup.add(topRail, botRail);

    const matDoorHazard = makeCanvasDecal('mat_hangar_door_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 26, h);
            ctx2d.lineTo(sx + 26 + h * 0.65, 0);
            ctx2d.lineTo(sx + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 96, roughness: 0.72, metalness: 0.04 });

    const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, L.doorH - 0.10 * S, L.doorT, 0.06 * S, 2, 2.4));
    const doorWinFrameGeo = makeRecessedPanel(doorW * 0.76, 1.15 * S, 0.16 * S, 0.10 * S, 0.08 * S, 0.025 * S);
    const doorWinGlassGeo = makeRoundedBox(doorW * 0.68, 0.90 * S, 0.06 * S, 0.02 * S, 1, 2.2);

    const doorSpecs = [
        { tag: 'l', sgn: 1, zOff: 0.04 * S, limits: [0, doorSlideMax] },
        { tag: 'r', sgn: -1, zOff: -0.04 * S, limits: [-doorSlideMax, 0] }
    ];
    for (const ds of doorSpecs) {
        const closedX = ds.sgn * (doorW * 0.5 - L.doorOverlap * 0.5);
        const doorPivot = mountPivotAtLocal(`door_${ds.tag}_pivot`, animGroup, [closedX, baseY + L.doorH * 0.5, doorPlaneZ + ds.zOff], {
            role: 'hangar_door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: ds.limits },
            defaultOpenRatio: doorOpen
        });
        const doorOffset = makeOffsetGroup(doorPivot, `door_${ds.tag}_offset`, { rot: [0, 0, 0], pos: [ds.sgn * doorOpen * doorSlideMax, 0, 0] });

        const panel = markNamedPart(makeMesh(`hangar_door_panel_${ds.tag}`, doorPanelGeo, matSteel));
        doorOffset.add(panel);

        const winFrame = makeMesh(`hangar_door_window_frame_${ds.tag}`, doorWinFrameGeo, matDark);
        winFrame.position.set(0, L.doorH * 0.24, L.doorT * 0.5 + 0.02 * S);
        doorOffset.add(winFrame);

        const winGlass = makeMesh(`hangar_door_window_glass_${ds.tag}`, doorWinGlassGeo, matGlass, false);
        winGlass.position.set(0, L.doorH * 0.24, L.doorT * 0.5 + 0.04 * S);
        doorOffset.add(winGlass);

        mountSurfaceDecal(`hangar_door_hazard_${ds.tag}`, panel, matDoorHazard, [doorW * 0.88, 0.62 * S], {
            face: '+z', offsetUV: [0, -L.doorH * 0.34], surfaceOffset: 0.020 * S, parent: doorOffset
        });
    }
    doorPanelGeo.dispose(); doorWinFrameGeo.dispose(); doorWinGlassGeo.dispose();

    // 5. Side Structural Buttresses, Clerestory Recessed Windows & Rear Service Facilities
    const buttressGeo = makeRoundedBox(0.56 * S, L.wallH - 0.16 * S, 0.62 * S, 0.06 * S, 1, 2.4, 0.86);
    for (const sx of [-1, 1]) {
        for (let bi = 0; bi < 3; bi++) {
            const bz = backZ + 2.2 * S + bi * ((L.hallD - 4.4 * S) / 2);
            const buttress = makeMesh(`hangar_buttress_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, buttressGeo, matSteel);
            buttress.position.set(sx * (L.hallW * 0.5 + 0.18 * S), baseY + (L.wallH - 0.16 * S) * 0.5, bz);
            animGroup.add(buttress);
        }

        const sideWinFace = sx > 0 ? '+x' : '-x';
        const sideWin = makeMesh(`hangar_side_clerestory_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.32 * S, 1.65 * S, L.hallD * 0.62, 0.18 * S, 0.16 * S, 0.04 * S, { upAxis: sideWinFace }), matDark);
        sideWin.position.set(sx * (L.hallW * 0.5 + 0.06 * S), baseY + L.wallH * 0.68, hallCenterZ);
        animGroup.add(sideWin);

        const sideGlass = makeMesh(`hangar_side_glass_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 1.24 * S, L.hallD * 0.56, 0.02 * S, 1, 2.2), matGlass, false);
        sideGlass.position.set(sx * (L.hallW * 0.5 + 0.12 * S), baseY + L.wallH * 0.68, hallCenterZ);
        animGroup.add(sideGlass);
    }
    buttressGeo.dispose();

    // Rear Service Vestibule, HVAC Exhaust Unit & Aviation Fuel Tanks (Back-3/4 Richness)
    const rearDoor = markNamedPart(makeMesh('hangar_rear_service_vestibule', makeRecessedPanel(2.1 * S, 2.65 * S, 0.56 * S, 0.22 * S, 0.34 * S, 0.04 * S, { upAxis: '-z' }), matDark));
    rearDoor.position.set(2.4 * S, baseY + 1.32 * S, backZ - 0.16 * S);
    animGroup.add(rearDoor);

    const rearAwning = makeMesh('hangar_rear_awning', makeRoundedBox(2.55 * S, 0.22 * S, 1.15 * S, 0.04 * S, 1, 2.3), matTrim);
    rearAwning.position.set(2.4 * S, baseY + 2.86 * S, backZ - 0.52 * S);
    animGroup.add(rearAwning);

    const rearHvac = markNamedPart(makeMesh('hangar_rear_hvac_unit', makeRoundedBox(2.6 * S, 1.85 * S, 1.35 * S, 0.09 * S, 2, 2.4), matSteel));
    rearHvac.position.set(-1.6 * S, baseY + 0.90 * S, backZ - 0.72 * S);
    animGroup.add(rearHvac);

    const rTank = 0.88 * S;
    const tankH = 3.45 * S;
    const tankProfile = [
        [0, 0],
        [rTank * 0.92, 0],
        [rTank, 0.18 * S],
        [rTank, tankH - 0.42 * S],
        [rTank * 0.78, tankH - 0.12 * S],
        [0, tankH]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 14);
    for (let fi = 0; fi < 2; fi++) {
        const fx = -L.hallW * 0.34 - fi * (rTank * 2.35);
        const fz = backZ - 1.15 * S;
        const tank = markNamedPart(makeMesh(`hangar_fuel_tank_${fi + 1}`, tankGeo, matCladding));
        tank.position.set(fx, baseY - 0.02 * S, fz);
        animGroup.add(tank);

        const band = makeMesh(`hangar_fuel_band_${fi + 1}`, makeRoundedBox(rTank * 2.08, 0.26 * S, rTank * 2.08, 0.06 * S, 1, 2.3), matStripe);
        band.position.set(fx, baseY + tankH * 0.56, fz);
        animGroup.add(band);

        const pipe = makeStrutBetween(`hangar_fuel_pipe_${fi + 1}`, [fx, baseY + 0.75 * S, fz], [fx, baseY + 0.75 * S, backZ + 0.12 * S], 0.11 * S, matDark, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
        animGroup.add(pipe);
    }
    tankGeo.dispose();

    // 6. Hero Asymmetric Side Airfield Dispatch Tower + Comms Spire OR Compact Roof Windsock Mast
    let topBeaconY = roofPeakY + 3.2 * S;
    let towerGroupCenter = null;

    if (hasControlTower) {
        const tx = L.hallW * 0.5 + L.towerW * 0.44;
        const tz = hallCenterZ + 1.8 * S;
        towerGroupCenter = [tx, baseY + (L.towerShaftH + L.cabH) * 0.5, tz];

        const towerBase = markNamedPart(makeMesh('hangar_tower_base', makeRoundedBox(L.towerW + 0.42 * S, 2.6 * S, L.towerD + 0.42 * S, 0.10 * S, 2, 2.45), matConcrete));
        towerBase.position.set(tx, baseY + 1.28 * S, tz);
        animGroup.add(towerBase);

        const towerShaft = markNamedPart(makeMesh('hangar_tower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerShaftH, L.towerD, 0.12 * S, 2, 2.5, 0.88)), matCladding));
        towerShaft.position.set(tx, baseY + L.towerShaftH * 0.5 - 0.04 * S, tz);
        animGroup.add(towerShaft);

        const towerNeckY = baseY + L.towerShaftH;
        const catwalk = markNamedPart(makeMesh('hangar_tower_catwalk', makeRoundedBox(L.towerW + 1.15 * S, 0.38 * S, L.towerD + 1.15 * S, 0.08 * S, 2, 2.45), matDark));
        catwalk.position.set(tx, towerNeckY + 0.12 * S, tz);
        animGroup.add(catwalk);

        const cabGlass = markNamedPart(makeMesh('hangar_tower_cab_glass', makeRoundedBox(L.towerW + 0.48 * S, L.cabH, L.towerD + 0.48 * S, 0.12 * S, 2, 2.45, 1.14), matGlass, false));
        cabGlass.position.set(tx, towerNeckY + L.cabH * 0.5 + 0.24 * S, tz);
        animGroup.add(cabGlass);

        const cabCore = makeMesh('hangar_tower_cab_console', makeRoundedBox(L.towerW * 0.62, L.cabH * 0.48, L.towerD * 0.62, 0.08 * S, 1, 2.3), matDark);
        cabCore.position.set(tx, towerNeckY + L.cabH * 0.28 + 0.24 * S, tz);
        animGroup.add(cabCore);

        const cabRoofY = towerNeckY + L.cabH + 0.24 * S;
        const cabRoof = markNamedPart(makeMesh('hangar_tower_cab_roof', makeRoundedBox(L.towerW + 1.32 * S, 0.52 * S, L.towerD + 1.32 * S, 0.10 * S, 2, 2.5), matTrim));
        cabRoof.position.set(tx, cabRoofY + 0.22 * S, tz);
        animGroup.add(cabRoof);

        const radarPed = makeMesh('hangar_tower_radar_pedestal', makeRoundedBox(0.86 * S, 1.15 * S, 0.86 * S, 0.08 * S, 1, 2.4), matSteel);
        radarPed.position.set(tx - 0.85 * S, cabRoofY + 0.98 * S, tz + 0.45 * S);
        animGroup.add(radarPed);

        const radarBar = markNamedPart(makeMesh('hangar_tower_radar_scanner', makeRoundedBox(2.35 * S, 0.52 * S, 0.34 * S, 0.08 * S, 2, 2.4), matCladding));
        radarBar.position.set(tx - 0.85 * S, cabRoofY + 1.68 * S, tz + 0.45 * S);
        radarBar.rotation.y = 0.42;
        animGroup.add(radarBar);

        const spireBaseY = cabRoofY + 0.44 * S;
        const spireProfile = [
            [0, 0],
            [0.34 * S, 0],
            [0.24 * S, L.spireH * 0.35],
            [0.12 * S, L.spireH * 0.85],
            [0.06 * S, L.spireH],
            [0, L.spireH]
        ];
        const spireGeo = makeLatheProfile(spireProfile, 10);
        const spire = markNamedPart(makeMesh('hangar_tower_spire', spireGeo, matSteel));
        spire.position.set(tx + 0.72 * S, spireBaseY - 0.06 * S, tz - 0.48 * S);
        animGroup.add(spire);
        spireGeo.dispose();

        topBeaconY = spireBaseY + L.spireH + 0.18 * S;
        const beacon = markNamedPart(makeMesh('hangar_aviation_beacon', new THREE.SphereGeometry(0.32 * S, 10, 8), matBeacon, false));
        beacon.position.set(tx + 0.72 * S, topBeaconY, tz - 0.48 * S);
        animGroup.add(beacon);

        // Front Apron Floodlight Stanchions (Seated via placeOnPlinth)
        const floodPostGeo = makeRoundedBox(0.36 * S, 3.6 * S, 0.36 * S, 0.05 * S, 1, 2.3);
        const floodHeadGeo = makeRoundedBox(0.88 * S, 0.46 * S, 0.38 * S, 0.05 * S, 1, 2.3);
        const floodLensGeo = makeRoundedBox(0.70 * S, 0.30 * S, 0.08 * S, 0.02 * S, 1, 2.2);
        for (const [fx, fz] of [[-0.86, 0.84], [0.86, 0.84]]) {
            const post = makeMesh(`hangar_apron_flood_${fx > 0 ? 'l' : 'r'}`, floodPostGeo, matDark);
            placeOnPlinth(post, apron, { xRatio: fx, zRatio: fz, margin: 0.45 * S, embed: 0.04 * S });
            animGroup.add(post);

            const head = makeMesh(`hangar_apron_flood_head_${fx > 0 ? 'l' : 'r'}`, floodHeadGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 1.88 * S, post.position.z - 0.14 * S);
            head.rotation.x = 0.28;
            animGroup.add(head);

            const lens = makeMesh(`hangar_apron_flood_lens_${fx > 0 ? 'l' : 'r'}`, floodLensGeo, matBayLight, false);
            lens.position.set(post.position.x, post.position.y + 1.84 * S, post.position.z - 0.34 * S);
            lens.rotation.x = 0.28;
            animGroup.add(lens);
        }
        floodPostGeo.dispose(); floodHeadGeo.dispose(); floodLensGeo.dispose();
    } else {
        const mastH = 4.2 * S;
        const mastGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.10 * S, mastH], [0, mastH]], 8);
        const roofMast = markNamedPart(makeMesh('hangar_roof_windsock_mast', mastGeo, matSteel));
        roofMast.position.set(0, roofPeakY + 0.65 * S, frontZ - 2.2 * S);
        animGroup.add(roofMast);
        mastGeo.dispose();

        const sockGeo = makeLatheProfile([[0, 0], [0.34 * S, 0.05 * S], [0.24 * S, 0.95 * S], [0.14 * S, 1.75 * S], [0, 1.80 * S]], 10);
        sockGeo.rotateZ(-Math.PI * 0.5);
        const windsock = markNamedPart(makeMesh('hangar_roof_windsock', sockGeo, matBeacon));
        windsock.position.set(0.18 * S, roofPeakY + mastH + 0.10 * S, frontZ - 2.2 * S);
        animGroup.add(windsock);
        sockGeo.dispose();

        topBeaconY = roofPeakY + mastH + 0.85 * S;
        const beacon = markNamedPart(makeMesh('hangar_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeacon, false));
        beacon.position.set(0, topBeaconY, frontZ - 2.2 * S);
        animGroup.add(beacon);
    }

    // 7. Standard Landmark Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, baseY, frontZ + 1.65 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.86 * S, hallCenterZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('interior_socket', animGroup, [0, baseY + 0.06 * S, hallCenterZ + 0.4 * S], [0, 0, 0], { accepts: ['prop_small', 'character_driver'] });

    addCollider({
        name: 'col_hangar_apron',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.apronH * 0.5, 0],
        halfExtents: [L.apronW * 0.5, L.apronH * 0.5, L.apronD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_hangar_hall',
        type: 'box',
        parentNode: animGroup,
        center: [0, baseY + (L.wallH + L.archH) * 0.5, hallCenterZ],
        halfExtents: [L.hallW * 0.52, (L.wallH + L.archH) * 0.5, L.hallD * 0.52],
        layer: 'architecture'
    });
    if (hasControlTower && towerGroupCenter) {
        addCollider({
            name: 'col_hangar_tower',
            type: 'box',
            parentNode: animGroup,
            center: towerGroupCenter,
            halfExtents: [L.towerW * 0.62, (L.towerShaftH + L.cabH) * 0.52, L.towerD * 0.62],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}