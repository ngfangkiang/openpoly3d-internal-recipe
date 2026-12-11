// Asset: wooden_war_cart | Pack: military_tactics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_war_cart',
    name: 'Wooden War Cart',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'cargo_transport'],
    sceneTags: ['vehicle', 'medieval', 'war_cart', 'wagon', 'siege', 'wood', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'dark_siege', 'royal_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartLength: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        hasWarCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Iron War Cart', values: { colorway: 'oak_iron', accentColor: '', cartLength: 2.8, hasWarCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault Cart', values: { colorway: 'dark_siege', accentColor: '', cartLength: 2.4, hasWarCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Siege Wagon Open', values: { colorway: 'royal_vanguard', accentColor: '', cartLength: 3.2, hasWarCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Raid Cart', values: { colorway: 'dark_siege', accentColor: '#FF9E2C', cartLength: 2.8, hasWarCanopy: false, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Open Bed', values: { colorway: 'royal_vanguard', accentColor: '#C93B4B', cartLength: 3.0, hasWarCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iron_siege_battering_ram', 'medieval_supply_barrel_rack', 'armored_war_horse_mount', 'wooden_palisade_gate_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLoftSurface, makeSubdividedSheet, makeVaultedChestBox,
        makeDiamondBlade, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'dark_siege', 'royal_vanguard'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartLength = clamp(options.cartLength, 2.4, 3.2, 2.8);
    const hasWarCanopy = options.hasWarCanopy !== undefined ? Boolean(options.hasWarCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartLength, hasWarCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', leather: '#5A3A22', glow: '#FF9E2C', canvas: '#E8DAC2' },
        dark_siege: { wood: '#5B4332', darkWood: '#3A281D', iron: '#2A2F38', brass: '#B8893E', cloth: '#8B2635', leather: '#3E2719', glow: '#FF7A1A', canvas: '#B9AE9A' },
        royal_vanguard: { wood: '#A87444', darkWood: '#633E20', iron: '#485260', brass: '#E2B654', cloth: '#2F6FD6', leather: '#52341E', glow: '#FFAE38', canvas: '#F2E9D8' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const accentHex = resolveHex(accentColor, pal.cloth);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        length: cartLength * S,
        width: 1.56 * S,
        rWheel: 0.50 * S,
        tireW: 0.14 * S,
        rHub: 0.11 * S,
        bedY: 0.66 * S,
        bedThick: 0.08 * S,
        sideH: 0.68 * S,
        sideThick: 0.07 * S,
        frontAxleZ: cartLength * 0.30 * S,
        rearAxleZ: -cartLength * 0.30 * S,
        trackHalfW: (1.56 * 0.5 + 0.14 * 0.5 + 0.075) * S,
        shaftLen: 1.18 * S,
        canopyH: 0.86 * S,
        canopyFrontZ: cartLength * 0.14 * S,
        canopyRearZ: -cartLength * 0.46 * S,
        driverSeatZ: cartLength * 0.31 * S,
        rShield: 0.31 * S,
        rKeg: 0.19 * S,
        kegH: 0.54 * S,
        hasWarCanopy: hasWarCanopy ? 1 : 0
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matDarkWood = makeMat('mat_cart_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matSteel = makeMat('mat_cart_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_cart_cloth', 'cloth_accent', { color: accentHex, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanvas = makeMat('mat_cart_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cart_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_cart_rope', 'secondary_trim', { color: '#C9AD7F', roughness: 0.90, metalness: 0.02, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFE4B5', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x' });
    const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matWheelHub = makeMat('mat_wheel_hub', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });

    const shieldDecalMat = makeCanvasDecal('mat_shield_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: accentHex, accentColor: pal.brass });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.62, metalness: 0.12 });

    const tailgateDecalMat = makeCanvasDecal('mat_tailgate_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.darkWood;
        ctx.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(w * 0.08, h * 0.15, w * 0.84, h * 0.70);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.64, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.36, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', w * 0.5, h * 0.51, w * 0.36);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.08 });

    const bannerDecalMat = makeCanvasDecal('mat_banner_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', { bgColor: accentHex, primaryColor: '#FFF6E5', accentColor: pal.brass });
    }, { width: 256, height: 512, roughness: 0.84, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const ax = rHex(applied.accentColor, p.cloth);
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
        if (matByName.mat_cart_darkwood) matByName.mat_cart_darkwood.color.set(p.darkWood);
        if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
        if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
        if (matByName.mat_wheel_hub) matByName.mat_wheel_hub.color.set(p.iron);
        if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_cart_cloth) matByName.mat_cart_cloth.color.set(ax);
        if (matByName.mat_cart_canvas) matByName.mat_cart_canvas.color.set(p.canvas);
        if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gx);
            setDayEmissive(matByName.mat_lantern_glow, gx, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, gx, 1.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Undercarriage Rails, Bolsters & Slatted Deck
    const railX = L.width * 0.36;
    const railH = 0.13 * S;
    const railY = L.bedY - railH * 0.5 - 0.01 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`chassis_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, railH, L.length * 1.04, 0.018 * S, 2, 2.3)), matDarkWood);
        rail.position.set(sgn * railX, railY, 0);
        chassisPivot.add(rail);
    }

    for (const [bTag, zPos] of [['front', L.frontAxleZ], ['mid', 0], ['rear', L.rearAxleZ]]) {
        const bolster = makeMesh(`axle_bolster_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.11 * S, 0.16 * S, 0.016 * S, 2, 2.3)), matDarkWood);
        bolster.position.set(0, L.rWheel + 0.06 * S, zPos);
        chassisPivot.add(bolster);
    }

    const plankCount = 5;
    const plankW = (L.width - 0.12 * S) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5 - i) * plankW;
        const plank = makeMesh(`deck_plank_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(plankW - 0.012 * S, L.bedThick, L.length - 0.06 * S, 0.012 * S, 2, 2.4)), matWood);
        plank.position.set(px, L.bedY + L.bedThick * 0.5, 0);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        chassisPivot.add(plank);
    }

    // Front & rear deck iron rub-beams
    const frontBeam = makeMesh('front_rub_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.06 * S, 0.12 * S, 0.11 * S, 0.018 * S, 2, 2.3)), matIron);
    frontBeam.position.set(0, L.bedY + 0.04 * S, L.length * 0.5 + 0.01 * S);
    const rearBeam = makeMesh('rear_rub_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.04 * S, 0.11 * S, 0.09 * S, 0.016 * S, 2, 2.3)), matIron);
    rearBeam.position.set(0, L.bedY + 0.03 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(frontBeam, rearBeam);

    // Front iron war spikes on bumper
    const spikeGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.032 * S, 0.05 * S], [0, 0.20 * S]], lodSeg(8, 6));
    spikeGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sx] of [-0.46 * S, 0, 0.46 * S].entries()) {
        const sp = makeMesh(`front_ram_spike_${idx + 1}`, spikeGeo, matSteel);
        sp.position.set(sx, L.bedY + 0.04 * S, L.length * 0.5 + 0.05 * S);
        chassisPivot.add(sp);
    }
    spikeGeo.dispose();

    // 2. Sculpted Front Draft Shafts & Yoke Crossbar
    const shaftStartZ = L.length * 0.5 - 0.18 * S;
    const shaftEndZ = L.length * 0.5 + L.shaftLen;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pts = [
            [sgn * railX, railY, shaftStartZ],
            [sgn * (railX - 0.04 * S), railY + 0.06 * S, shaftStartZ + L.shaftLen * 0.45],
            [sgn * (railX - 0.10 * S), railY + 0.18 * S, shaftEndZ]
        ];
        const shaftGeo = makeTaperedTube(pts, [0.052 * S, 0.044 * S, 0.036 * S], lodSeg(12, 8), lodSeg(8, 6), { profile: 'round' });
        chassisPivot.add(makeMesh(`draft_shaft_${tag}`, shaftGeo, matDarkWood));
        shaftGeo.dispose();

        const tipCap = makeMesh(`draft_tip_${tag}`, makeRoundedBox(0.09 * S, 0.09 * S, 0.11 * S, 0.018 * S, 1, 2.4), matIron);
        tipCap.position.set(sgn * (railX - 0.10 * S), railY + 0.18 * S, shaftEndZ - 0.02 * S);
        chassisPivot.add(tipCap);
    }
    const yokeBar = makeMesh('draft_yoke_bar', bakeConvexEdgeHighlight(makeRoundedBox(railX * 2.02, 0.08 * S, 0.09 * S, 0.018 * S, 2, 2.3)), matWood);
    yokeBar.position.set(0, railY + 0.15 * S, shaftEndZ - 0.22 * S);
    chassisPivot.add(yokeBar);

    // 3. Armored Side Walls, Corner Stanchions, Iron Straps & Round War Shields
    const wallTopY = L.bedY + L.bedThick + L.sideH;
    const wallCenterY = L.bedY + L.bedThick + L.sideH * 0.5;
    const wallCant = 0.12;
    const shieldGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rShield * 0.96, -0.018 * S], [L.rShield, 0.0],
        [L.rShield * 0.94, 0.024 * S], [L.rShield * 0.34, 0.052 * S], [0, 0.060 * S]
    ], lodSeg(18, 12));
    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.97, 0.022 * S, 6, lodSeg(18, 12));
    const shieldBossGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.065 * S, 0.042 * S], [0, 0.068 * S]], lodSeg(10, 8));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.width * 0.5 - L.sideThick * 0.35);

        const lowerPanel = makeMesh(`side_wall_lower_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick, L.sideH * 0.58, L.length - 0.08 * S, 0.014 * S, 2, 2.4)), matWood);
        lowerPanel.position.set(wallX, L.bedY + L.bedThick + L.sideH * 0.29, 0);
        lowerPanel.rotation.z = -sgn * wallCant;
        chassisPivot.add(lowerPanel);

        const upperRail = makeMesh(`side_wall_upper_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick * 1.12, L.sideH * 0.28, L.length - 0.06 * S, 0.016 * S, 2, 2.3)), matDarkWood);
        upperRail.position.set(wallX + sgn * 0.042 * S, wallTopY - L.sideH * 0.14, 0);
        upperRail.rotation.z = -sgn * wallCant;
        chassisPivot.add(upperRail);

        const capIron = makeMesh(`side_wall_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick * 1.25, 0.042 * S, L.length - 0.04 * S, 0.010 * S, 1, 2.4)), matIron);
        capIron.position.set(wallX + sgn * 0.056 * S, wallTopY + 0.01 * S, 0);
        capIron.rotation.z = -sgn * wallCant;
        chassisPivot.add(capIron);

        const postZs = [-L.length * 0.46, -L.length * 0.15, L.length * 0.16, L.length * 0.46];
        for (let p = 0; p < postZs.length; p++) {
            const post = makeMesh(`side_post_${tag}_${p + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.sideH + 0.12 * S, 0.095 * S, 0.014 * S, 2, 2.3)), matDarkWood);
            post.position.set(wallX + sgn * 0.025 * S, wallCenterY - 0.01 * S, postZs[p]);
            post.rotation.z = -sgn * wallCant;
            chassisPivot.add(post);

            const strap = makeMesh(`post_strap_${tag}_${p + 1}`, makeRoundedBox(0.112 * S, 0.09 * S, 0.112 * S, 0.010 * S, 1, 2.4), matIron);
            strap.position.set(wallX + sgn * 0.052 * S, wallTopY - 0.10 * S, postZs[p]);
            strap.rotation.z = -sgn * wallCant;
            chassisPivot.add(strap);
        }

        // Twin war shields mounted cleanly on outer side walls
        for (const [sIdx, sZ] of [L.length * 0.24, -L.length * 0.24].entries()) {
            const shX = wallX + sgn * (L.sideThick * 0.5 + 0.068 * S);
            const shY = wallCenterY + 0.02 * S;
            const sh = makeMesh(`war_shield_${tag}_${sIdx + 1}`, shieldGeo, matDarkWood);
            sh.position.set(shX, shY, sZ);
            sh.rotation.z = -sgn * (Math.PI * 0.5 + wallCant);
            chassisPivot.add(sh);

            const rim = makeMesh(`war_shield_rim_${tag}_${sIdx + 1}`, shieldRimGeo, matIron);
            rim.position.set(shX + sgn * 0.012 * S, shY, sZ);
            rim.rotation.y = Math.PI * 0.5;
            rim.rotation.x = 0;
            rim.rotation.z = -sgn * wallCant;
            chassisPivot.add(rim);

            const boss = makeMesh(`war_shield_boss_${tag}_${sIdx + 1}`, shieldBossGeo, matBrass);
            boss.position.set(shX + sgn * 0.048 * S, shY, sZ);
            boss.rotation.z = -sgn * (Math.PI * 0.5 + wallCant);
            chassisPivot.add(boss);

            mountSurfaceDecal(`shield_decal_${tag}_${sIdx + 1}`, sh, shieldDecalMat, [L.rShield * 1.65, L.rShield * 1.65], {
                face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
            });
        }
    }
    shieldGeo.dispose();
    shieldRimGeo.dispose();
    shieldBossGeo.dispose();

    // 4. Front Armored Mantlet & Driver Bench
    const mantletH = L.sideH * 1.12;
    const mantlet = makeMesh('front_mantlet', makeRecessedPanel(L.width * 0.96, mantletH, 0.10 * S, 0.07 * S, 0.036 * S, 0.012 * S), matDarkWood);
    mantlet.position.set(0, L.bedY + L.bedThick + mantletH * 0.5, L.length * 0.5 - 0.06 * S);
    const mantletLip = makeMesh('front_mantlet_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.075 * S, 0.13 * S, 0.016 * S, 2, 2.3)), matIron);
    mantletLip.position.set(0, L.bedY + L.bedThick + mantletH + 0.015 * S, L.length * 0.5 - 0.06 * S);
    chassisPivot.add(mantlet, mantletLip);

    const benchY = L.bedY + L.bedThick + 0.34 * S;
    const driverBench = makeMesh('driver_bench', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.08 * S, 0.36 * S, 0.018 * S, 2, 2.4)), matLeather);
    driverBench.position.set(0, benchY, L.driverSeatZ);
    const benchBack = makeMesh('driver_bench_back', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.24 * S, 0.07 * S, 0.016 * S, 2, 2.3)), matWood);
    benchBack.position.set(0, benchY + 0.16 * S, L.driverSeatZ - 0.16 * S);
    for (const sgn of [-1, 1]) {
        const leg = makeMesh(`bench_support_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.34 * S, 0.26 * S, 0.012 * S, 1, 2.4), matDarkWood);
        leg.position.set(sgn * (L.width * 0.36), L.bedY + L.bedThick + 0.17 * S, L.driverSeatZ);
        chassisPivot.add(leg);
    }
    chassisPivot.add(driverBench, benchBack);

    // 5. Optional Arched War Canopy (Structure Knob)
    if (hasWarCanopy) {
        const archHalfW = L.width * 0.52;
        const archBaseY = wallTopY - 0.02 * S;
        const ribCount = 4;
        for (let r = 0; r < ribCount; r++) {
            const t = r / (ribCount - 1);
            const rz = L.canopyRearZ + t * (L.canopyFrontZ - L.canopyRearZ);
            const archPts = [];
            for (let k = 0; k <= 8; k++) {
                const ang = (k / 8) * Math.PI;
                archPts.push([Math.cos(ang) * archHalfW, archBaseY + Math.sin(ang) * L.canopyH, rz]);
            }
            const ribGeo = makeTaperedTube(archPts, 0.036 * S, lodSeg(14, 10), lodSeg(6, 5), { profile: 'round' });
            chassisPivot.add(makeMesh(`canopy_rib_${r + 1}`, ribGeo, matDarkWood));
            ribGeo.dispose();
        }

        const canopyProfile = [];
        const pSegs = 12;
        const thick = 0.042 * S;
        for (let k = 0; k <= pSegs; k++) {
            const ang = (k / pSegs) * Math.PI;
            canopyProfile.push([Math.cos(ang) * (archHalfW + thick), Math.sin(ang) * (L.canopyH + thick)]);
        }
        for (let k = pSegs; k >= 0; k--) {
            const ang = (k / pSegs) * Math.PI;
            canopyProfile.push([Math.cos(ang) * (archHalfW - 0.008 * S), Math.sin(ang) * (L.canopyH - 0.008 * S)]);
        }
        const canopyPath = [
            [0, archBaseY, L.canopyRearZ - 0.04 * S],
            [0, archBaseY - 0.02 * S, L.canopyRearZ + (L.canopyFrontZ - L.canopyRearZ) * 0.33],
            [0, archBaseY - 0.02 * S, L.canopyRearZ + (L.canopyFrontZ - L.canopyRearZ) * 0.66],
            [0, archBaseY, L.canopyFrontZ + 0.04 * S]
        ];
        const canopyStations = [
            { t: 0.0, profile: canopyProfile, scaleX: 1.02, scaleY: 1.02 },
            { t: 0.33, profile: canopyProfile, scaleX: 1.0, scaleY: 0.99 },
            { t: 0.66, profile: canopyProfile, scaleX: 1.0, scaleY: 0.99 },
            { t: 1.0, profile: canopyProfile, scaleX: 1.02, scaleY: 1.02 }
        ];
        const canopyGeo = makeLoftSurface(canopyPath, canopyStations, {
            tubularSeg: lodSeg(16, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
        });
        chassisPivot.add(markNamedPart(makeMesh('war_canopy_tarp', canopyGeo, matCanvas)));
        canopyGeo.dispose();

        const ridgePole = makeMesh('canopy_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.07 * S, (L.canopyFrontZ - L.canopyRearZ) + 0.16 * S, 0.015 * S, 2, 2.3)), matIron);
        ridgePole.position.set(0, archBaseY + L.canopyH + thick + 0.015 * S, (L.canopyFrontZ + L.canopyRearZ) * 0.5);
        chassisPivot.add(ridgePole);

        for (const sgn of [-1, 1]) {
            const trimBand = makeMesh(`canopy_trim_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.12 * S, (L.canopyFrontZ - L.canopyRearZ) + 0.12 * S, 0.012 * S, 1, 2.4), matCloth);
            trimBand.position.set(sgn * (archHalfW + thick * 0.55), archBaseY + 0.06 * S, (L.canopyFrontZ + L.canopyRearZ) * 0.5);
            chassisPivot.add(trimBand);
        }
    }

    // 6. Cargo Bay: Powder Kegs, Munitions Chest, War Spears & Coiled Rope
    const deckTopY = L.bedY + L.bedThick;
    const kegGeo = makeLatheProfile([
        [0, 0], [L.rKeg * 0.82, 0], [L.rKeg * 0.86, 0.04 * S],
        [L.rKeg, L.kegH * 0.5], [L.rKeg * 0.86, L.kegH - 0.04 * S],
        [L.rKeg * 0.82, L.kegH], [0, L.kegH]
    ], lodSeg(14, 10));
    const hoopGeo = new THREE.TorusGeometry(L.rKeg * 0.95, 0.016 * S, 6, lodSeg(14, 10));
    hoopGeo.rotateX(Math.PI * 0.5);

    for (const [kIdx, [kx, kz]] of [[0.34 * S, -0.34 * S], [0.30 * S, -0.78 * S]].entries()) {
        const keg = makeMesh(`powder_keg_${kIdx + 1}`, kegGeo, matWood);
        keg.position.set(kx, deckTopY - 0.01 * S, kz);
        chassisPivot.add(keg);
        for (const [hIdx, hy] of [0.14 * S, L.kegH - 0.14 * S].entries()) {
            const hoop = makeMesh(`keg_hoop_${kIdx + 1}_${hIdx + 1}`, hoopGeo, matIron);
            hoop.position.set(kx, deckTopY + hy, kz);
            chassisPivot.add(hoop);
        }
    }
    kegGeo.dispose();
    hoopGeo.dispose();

    const chestGeo = makeVaultedChestBox(0.68 * S, 0.72 * S, 0.36 * S, 0.44 * S, 0.46 * S, 0.10 * S);
    const chest = makeMesh('munitions_chest', chestGeo, matDarkWood);
    chest.position.set(-0.24 * S, deckTopY + 0.17 * S, -0.46 * S);
    chest.rotation.y = 0.08;
    const chestLock = makeMesh('munitions_chest_lock', makeRoundedBox(0.10 * S, 0.11 * S, 0.04 * S, 0.012 * S, 1, 2.5), matBrass);
    chestLock.position.set(-0.22 * S, deckTopY + 0.28 * S, -0.22 * S);
    chassisPivot.add(chest, chestLock);
    chestGeo.dispose();

    // Side War Spears (2x) racked along right interior wall
    const spearBladeGeo = makeDiamondBlade(0.32 * S, 0.036 * S, 0.068 * S, 0.016 * S, 0.32);
    for (let sp = 0; sp < 2; sp++) {
        const sx = -(L.width * 0.5 - 0.14 * S);
        const sy = deckTopY + 0.34 * S + sp * 0.14 * S;
        const shaft = makeStrutBetween(`war_spear_shaft_${sp + 1}`, [sx, sy, -L.length * 0.36], [sx, sy + 0.08 * S, L.length * 0.28], 0.018 * S, matDarkWood, { parent: chassisPivot });
        const blade = makeMesh(`war_spear_blade_${sp + 1}`, spearBladeGeo, matSteel);
        blade.position.set(sx, sy + 0.08 * S, L.length * 0.28);
        blade.rotation.x = Math.PI * 0.5;
        chassisPivot.add(shaft, blade);
    }
    spearBladeGeo.dispose();

    // Coiled rope on front-left floor beside driver
    const ropeGeo = new THREE.TorusGeometry(0.13 * S, 0.032 * S, 6, lodSeg(14, 10));
    ropeGeo.rotateX(Math.PI * 0.5);
    const ropeCoil = makeMesh('deck_rope_coil', ropeGeo, matRope);
    ropeCoil.position.set(0.46 * S, deckTopY + 0.03 * S, L.driverSeatZ + 0.28 * S);
    chassisPivot.add(ropeCoil);
    ropeGeo.dispose();

    // 7. Articulated Rear Battle Tailgate / Boarding Ramp (tailgate_pivot)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, deckTopY, -L.length * 0.5 + 0.05 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: 0
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * (Math.PI * 0.52), 0, 0] });

    const tgPanel = makeMesh('tailgate_panel', makeRecessedPanel(L.width - 0.16 * S, L.sideH * 0.94, 0.085 * S, 0.065 * S, 0.032 * S, 0.012 * S, { face: '-z' }), matWood);
    tgPanel.position.set(0, L.sideH * 0.47, 0);
    tailgateOffset.add(tgPanel);

    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.11 * S, 0.012 * S, 1, 2.4)), matIron);
        hinge.position.set(sgn * (L.width * 0.32), 0.10 * S, -0.01 * S);
        tailgateOffset.add(hinge);
    }
    const tgTopBar = makeMesh('tailgate_top_iron', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.12 * S, 0.055 * S, 0.10 * S, 0.012 * S, 1, 2.4)), matIron);
    tgTopBar.position.set(0, L.sideH * 0.94, 0);
    tailgateOffset.add(tgTopBar);

    mountSurfaceDecal('tailgate_insignia_decal', tgPanel, tailgateDecalMat, [L.width * 0.62, L.sideH * 0.56], {
        face: '-z', surfaceOffset: 0.005, insideRecess: true, recessDepth: 0.032 * S, parent: tailgateOffset
    });

    // 8. Hero Asymmetry: Front-Left Swinging War Lantern (lantern_pivot) & Rear-Right War Banner (banner_pivot)
    const jibPts = [
        [L.width * 0.48, wallTopY - 0.14 * S, L.length * 0.46],
        [L.width * 0.56, wallTopY + 0.28 * S, L.length * 0.54],
        [L.width * 0.64, wallTopY + 0.34 * S, L.length * 0.64]
    ];
    const jibGeo = makeTaperedTube(jibPts, [0.026 * S, 0.022 * S, 0.018 * S], lodSeg(10, 6), lodSeg(6, 5));
    chassisPivot.add(makeMesh('lantern_jib_arm', jibGeo, matIron));
    jibGeo.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [L.width * 0.64, wallTopY + 0.33 * S, L.length * 0.64], {
        role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-22, 22] }
    }));
    const lanCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.06 * S, 0.055 * S], [0, 0.095 * S]], lodSeg(8, 6));
    const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(0, -0.10 * S, 0);
    const lanGlass = makeMesh('lantern_glass', makeRoundedBox(0.13 * S, 0.18 * S, 0.13 * S, 0.022 * S, 1, 2.4), matGlass, false);
    lanGlass.position.set(0, -0.19 * S, 0);
    const lanCore = makeMesh('lantern_flame_core', makeRoundedBox(0.072 * S, 0.11 * S, 0.072 * S, 0.022 * S, 1, 2.4), matLanternGlow, false);
    lanCore.position.set(0, -0.19 * S, 0);
    const lanBase = makeMesh('lantern_base', makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.012 * S, 1, 2.4), matIron);
    lanBase.position.set(0, -0.29 * S, 0);
    lanternPivot.add(lanCap, lanGlass, lanCore, lanBase);
    lanCapGeo.dispose();

    // Rear-right War Banner Standard
    const poleX = -(L.width * 0.50);
    const poleZ = -L.length * 0.44;
    const poleTopY = wallTopY + (hasWarCanopy ? L.canopyH + 0.48 * S : 1.08 * S);
    const bannerPole = makeStrutBetween('war_banner_pole', [poleX, wallTopY - 0.36 * S, poleZ], [poleX, poleTopY, poleZ], 0.028 * S, matDarkWood, { parent: chassisPivot });
    const finialGeo = makeDiamondBlade(0.20 * S, 0.028 * S, 0.056 * S, 0.014 * S, 0.35);
    const poleFinial = makeMesh('banner_finial', finialGeo, matBrass);
    poleFinial.position.set(poleX, poleTopY - 0.02 * S, poleZ);
    chassisPivot.add(bannerPole, poleFinial);
    finialGeo.dispose();

    const bannerPivot = markNamedPart(mountPivotAtLocal('banner_pivot', chassisPivot, [poleX, poleTopY - 0.18 * S, poleZ], {
        role: 'banner_sway', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-24, 24], z: [-16, 16] }
    }));
    const bannerCross = makeMesh('banner_crossbar', makeRoundedBox(0.04 * S, 0.04 * S, 0.48 * S, 0.010 * S, 1, 2.4), matIron);
    bannerCross.position.set(0, 0, -0.22 * S);
    const bannerGeo = makeSubdividedSheet(0.42 * S, 0.84 * S, 0.018 * S, {
        segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
        curveZ: 0.07 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const bannerCloth = makeMesh('war_banner_cloth', bannerGeo, matCloth);
    bannerCloth.rotation.y = -Math.PI * 0.5;
    bannerCloth.position.set(0, -0.02 * S, -0.22 * S);
    bannerPivot.add(bannerCross, bannerCloth);
    bannerGeo.dispose();

    mountSurfaceDecal('banner_crest_decal', bannerCloth, bannerDecalMat, [0.30 * S, 0.56 * S], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bannerPivot
    });

    // 9. Four Spoked Iron-Rimmed Wooden War Wheels (Single-Root Nested Steering + Roll)
    const wheelSegs = lodSeg(18, 12);
    const makeRingPts = (rad, ccw) => {
        const pts = [];
        for (let i = 0; i < wheelSegs; i++) {
            const a = (i / wheelSegs) * Math.PI * 2 * (ccw ? 1 : -1);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };
    const felloeGeo = makeBeveledExtrude(makeRingPts(L.rWheel - 0.024 * S, true), L.tireW * 0.90, 0.010 * S, {
        axis: 'x', holes: [makeRingPts(L.rWheel - 0.105 * S, false)], bevelSegments: 2
    });
    const ironTireGeo = makeBeveledExtrude(makeRingPts(L.rWheel, true), L.tireW, 0.008 * S, {
        axis: 'x', holes: [makeRingPts(L.rWheel - 0.028 * S, false)], bevelSegments: 2
    });
    const hubGeo = makeLatheProfile([
        [0, -L.tireW * 0.68], [L.rHub * 0.85, -L.tireW * 0.68],
        [L.rHub, -L.tireW * 0.35], [L.rHub, L.tireW * 0.35],
        [L.rHub * 0.85, L.tireW * 0.68], [0, L.tireW * 0.68]
    ], lodSeg(12, 8));
    const hubSpikeGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.62, 0], [L.rHub * 0.42, 0.055 * S], [0, 0.14 * S]
    ], lodSeg(10, 6));
    const spokeGeo = makeRoundedBox(L.tireW * 0.42, L.rWheel - 0.06 * S, 0.056 * S, 0.010 * S, 1, 2.3);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            wPivot.add(makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood));
            wPivot.add(makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matWheelIron));

            const hub = makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelHub);
            hub.rotation.z = -sgn * Math.PI * 0.5;
            wPivot.add(hub);

            const hubSpike = makeMesh(`wheel_spike_${axleTag}${side}`, hubSpikeGeo, matWheelBrass);
            hubSpike.rotation.z = -sgn * Math.PI * 0.5;
            hubSpike.position.set(sgn * (L.tireW * 0.64), 0, 0);
            wPivot.add(hubSpike);

            for (let sp = 0; sp < 6; sp++) {
                const ang = (sp / 6) * Math.PI * 2;
                const spoke = makeMesh(`wheel_spoke_${axleTag}${side}_${sp + 1}`, spokeGeo, matWheelWood);
                spoke.position.set(0, Math.cos(ang) * (L.rWheel * 0.48), Math.sin(ang) * (L.rWheel * 0.48));
                spoke.rotation.x = ang;
                wPivot.add(spoke);
            }
        }
    }
    felloeGeo.dispose();
    ironTireGeo.dispose();
    hubGeo.dispose();
    hubSpikeGeo.dispose();
    spokeGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, benchY + 0.05 * S, L.driverSeatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('reins_anchor', chassisPivot, [0, railY + 0.19 * S, shaftEndZ - 0.22 * S], [0, 0, 0], { accepts: ['reins_anchor'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.24 * S, deckTopY + 0.02 * S, 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [0.32 * S, deckTopY + 0.02 * S, 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_war_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_draft_shafts', type: 'box', parentNode: chassisPivot,
        center: [0, railY + 0.10 * S, L.length * 0.5 + L.shaftLen * 0.48],
        halfExtents: [railX + 0.08 * S, 0.14 * S, L.shaftLen * 0.5],
        layer: 'vehicle'
    });
    addAutoCollider(tailgateOffset, { name: 'col_tailgate', type: 'box', parentNode: tailgateOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}