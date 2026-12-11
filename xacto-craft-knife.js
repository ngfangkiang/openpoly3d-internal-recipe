// Asset: xacto_craft_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi X-Acto #1 precision craft knife with 4-jaw collet chuck, swappable blade styles, anti-roll bolster, pocket clip, and LED work-ring.

export const meta = {
    id: 'xacto_craft_knife',
    name: 'X-Acto Precision Craft Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'precision_tool', 'energy_core'],
    sceneTags: ['tool', 'craft_knife', 'xacto', 'hobby', 'scalpel', 'studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'classic_silver', options: ['classic_silver', 'studio_black', 'brass_artisan', 'crimson_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeStyle: { type: 'select', group: 'structure', default: 'no11_classic', options: ['no11_classic', 'no16_scoring', 'no2_chisel'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.17, min: 0.13, max: 0.23, step: 0.02 },
        hasAntiRollKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic #11 Studio Knife', values: { finish: 'classic_silver', accentColor: '', bladeStyle: 'no11_classic', bladeLength: 0.17, hasAntiRollKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Scoring Scalpel', values: { finish: 'studio_black', accentColor: '', bladeStyle: 'no16_scoring', bladeLength: 0.13, hasAntiRollKit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy #2 Chisel Cutter', values: { finish: 'brass_artisan', accentColor: '', bladeStyle: 'no2_chisel', bladeLength: 0.23, hasAntiRollKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'LED Night Precision Cutter', values: { finish: 'studio_black', accentColor: '#00E5FF', bladeStyle: 'no11_classic', bladeLength: 0.19, hasAntiRollKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Architect Knife', values: { finish: 'crimson_pro', accentColor: '#FF9E2C', bladeStyle: 'no2_chisel', bladeLength: 0.17, hasAntiRollKit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['self_healing_cutting_mat', 'brass_architect_caliper', 'precision_blade_dispenser', 'desktop_magnifier_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_silver', 'studio_black', 'brass_artisan', 'crimson_pro'], 'classic_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeStyle = pick(options.bladeStyle, ['no11_classic', 'no16_scoring', 'no2_chisel'], 'no11_classic');
    const bladeLength = clamp(options.bladeLength, 0.13, 0.23, 0.17);
    const hasAntiRollKit = options.hasAntiRollKit !== undefined ? Boolean(options.hasAntiRollKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeStyle, bladeLength, hasAntiRollKit, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        classic_silver: { body: '#C6D0DA', knurl: '#9AA5B2', trim: '#D4A24C', core: '#363D47', rubber: '#2B3038', blade: '#E2E9F0', cord: '#C93B4B', glow: '#00E5FF' },
        studio_black: { body: '#343A44', knurl: '#4B5360', trim: '#D4A24C', core: '#232830', rubber: '#1F2329', blade: '#DCE4EC', cord: '#FF9E2C', glow: '#00E5FF' },
        brass_artisan: { body: '#C99A48', knurl: '#A37A32', trim: '#464E5A', core: '#2D333C', rubber: '#4E3524', blade: '#E4EBF2', cord: '#3B8C5A', glow: '#FF9E2C' },
        crimson_pro: { body: '#B83644', knurl: '#8F2935', trim: '#D4A24C', core: '#2C313A', rubber: '#262B33', blade: '#E0E8F0', cord: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.classic_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleBotY: -0.178 * S,
        handleTopY: 0.088 * S,
        pommelBotY: -0.226 * S,
        bolsterY: 0.094 * S,
        ledRingY: 0.114 * S,
        nutBotY: 0.118 * S,
        nutTopY: 0.150 * S,
        colletTopY: 0.188 * S,
        bladeBaseY: 0.162 * S,
        bladeLen: bladeLength * S,
        rHandle: 0.023 * S,
        rKnurl: 0.027 * S,
        rBolster: 0.040 * S,
        rCollet: 0.021 * S,
        bladeThickX: 0.011 * S
    });

    const matBody = makeMat('mat_knife_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matKnurl = makeMat('mat_knife_knurl', 'secondary_trim', {
        color: pal.knurl, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_knife_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_knife_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_knife_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCord = makeMat('mat_knife_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLed = makeMat('mat_knife_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.classic_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_body) matByName.mat_knife_body.color.set(p.body);
        if (matByName.mat_knife_knurl) matByName.mat_knife_knurl.color.set(p.knurl);
        if (matByName.mat_knife_trim) matByName.mat_knife_trim.color.set(p.trim);
        if (matByName.mat_knife_rubber) matByName.mat_knife_rubber.color.set(p.rubber);
        if (matByName.mat_knife_cord) matByName.mat_knife_cord.color.set(p.cord);
        if (matByName.mat_knife_led) {
            matByName.mat_knife_led.color.set(g);
            setDayEmissive(matByName.mat_knife_led, g, 0.28);
            setNightEmissive(matByName.mat_knife_led, g, 1.45);
        }
    });

    const segLathe = lodSeg(18, 12);

    // 1. Primary sculpted ergonomic handle barrel
    const barrelGeo = makeLatheProfile([
        [0, L.handleBotY],
        [L.rHandle * 0.84, L.handleBotY],
        [L.rHandle * 0.94, L.handleBotY + 0.018 * S],
        [L.rHandle * 1.04, -0.095 * S],
        [L.rHandle * 0.96, -0.025 * S],
        [L.rHandle * 1.02, 0.022 * S],
        [L.rHandle * 0.92, L.handleTopY],
        [0, L.handleTopY]
    ], segLathe);
    const barrelMesh = markNamedPart(makeMesh('knife_handle_barrel', barrelGeo, matBody));
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // 2. Knurled finger grip sleeve & rubberized ergonomic cushion rings
    const knurlGeo = makeLatheProfile([
        [0, 0.016 * S],
        [L.rKnurl * 0.92, 0.016 * S],
        [L.rKnurl, 0.024 * S],
        [L.rKnurl * 1.03, 0.052 * S],
        [L.rKnurl, 0.078 * S],
        [L.rKnurl * 0.92, 0.086 * S],
        [0, 0.086 * S]
    ], segLathe);
    const knurlMesh = markNamedPart(makeMesh('knife_knurled_grip', knurlGeo, matKnurl));
    animGroup.add(knurlMesh);
    knurlGeo.dispose();

    const ringYList = [-0.132 * S, -0.106 * S, 0.028 * S, 0.072 * S];
    for (const [idx, ry] of ringYList.entries()) {
        const rRing = idx >= 2 ? L.rKnurl * 1.06 : L.rHandle * 1.08;
        const bandGeo = makeLatheProfile([
            [0, ry - 0.006 * S],
            [rRing * 0.92, ry - 0.006 * S],
            [rRing, ry],
            [rRing * 0.92, ry + 0.006 * S],
            [0, ry + 0.006 * S]
        ], segLathe);
        animGroup.add(makeMesh(`knife_grip_ring_${idx + 1}`, bandGeo, matRubber));
        bandGeo.dispose();
    }

    // 3. Rear spare-blade storage pommel cap & butt medallion
    const pommelGeo = makeLatheProfile([
        [0, L.pommelBotY],
        [L.rHandle * 0.72, L.pommelBotY],
        [L.rHandle * 1.04, L.pommelBotY + 0.012 * S],
        [L.rHandle * 1.10, L.pommelBotY + 0.032 * S],
        [L.rHandle * 1.02, L.handleBotY + 0.008 * S],
        [0, L.handleBotY + 0.008 * S]
    ], segLathe);
    const pommelMesh = markNamedPart(makeMesh('knife_pommel_cap', pommelGeo, matTrim));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const buttGeo = makeLatheProfile([
        [0, L.pommelBotY - 0.008 * S],
        [L.rHandle * 0.54, L.pommelBotY - 0.006 * S],
        [L.rHandle * 0.60, L.pommelBotY + 0.004 * S],
        [0, L.pommelBotY + 0.004 * S]
    ], lodSeg(14, 10));
    animGroup.add(makeMesh('knife_pommel_medallion', buttGeo, matCore));
    buttGeo.dispose();

    // 4. Recessed studio spec badge on +X & anodized metric scale inlay on +Z
    const badgePanelGeo = makeRecessedPanel(0.014 * S, 0.088 * S, 0.025 * S, 0.0038 * S, 0.0038 * S, 0.0022 * S, { upAxis: '+x' });
    const badgePanel = markNamedPart(makeMesh('knife_spec_badge_frame', badgePanelGeo, matCore));
    badgePanel.position.set(L.rHandle - 0.002 * S, -0.042 * S, 0);
    animGroup.add(badgePanel);
    badgePanelGeo.dispose();

    const bladeCode = bladeStyle === 'no11_classic' ? 'NO.11' : bladeStyle === 'no16_scoring' ? 'NO.16' : 'NO.2';
    const badgeMat = makeCanvasDecal('mat_knife_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRAFT', w * 0.5, h * 0.34, w * 0.80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText(bladeCode, w * 0.5, h * 0.68, w * 0.80);
    }, { width: 256, height: 512, roughness: 0.32, metalness: 0.25, transparent: false });
    mountSurfaceDecal('knife_spec_badge_decal', badgePanel, badgeMat, [0.018 * S, 0.074 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.0038 * S, surfaceOffset: 0.0018 * S, parent: animGroup
    });

    const rulerBarGeo = makeRoundedBox(0.018 * S, 0.098 * S, 0.010 * S, 0.0028 * S, 2, 2.4);
    const rulerBar = markNamedPart(makeMesh('knife_metric_scale_bar', rulerBarGeo, matCore));
    rulerBar.position.set(0, -0.044 * S, L.rHandle - 0.001 * S);
    animGroup.add(rulerBar);
    rulerBarGeo.dispose();

    const rulerMat = makeCanvasDecal('mat_knife_ruler_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#DCE4EC';
        for (let i = 0; i <= 20; i++) {
            const y = 24 + (h - 48) * (i / 20);
            const tickW = i % 5 === 0 ? w * 0.55 : w * 0.30;
            ctx2d.fillRect(14, y - 2, tickW, 4);
        }
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('MM', w - 14, h - 22, w * 0.65);
    }, { width: 128, height: 512, roughness: 0.36, metalness: 0.22, transparent: false });
    mountSurfaceDecal('knife_metric_scale_decal', rulerBar, rulerMat, [0.013 * S, 0.086 * S], {
        face: '+z', surfaceOffset: 0.0038 * S, parent: animGroup
    });

    // 5. Anti-roll bolster collar, pocket clip, and pommel lanyard (structure knob)
    if (hasAntiRollKit) {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const rad = i % 2 === 0 ? L.rBolster * 1.06 : L.rBolster * 0.94;
            octPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.030 * S, 0.006 * S, {
            axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.14);
        const bolsterMesh = markNamedPart(makeMesh('knife_antiroll_bolster', bolsterGeo, matTrim));
        bolsterMesh.position.set(0, L.bolsterY, 0);
        animGroup.add(bolsterMesh);
        bolsterGeo.dispose();

        const rivGeo = new THREE.SphereGeometry(0.0058 * S, 8, 6);
        for (const [ri, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
            const riv = makeMesh(`bolster_bolt_${ri + 1}`, rivGeo, matBlade);
            riv.position.set(Math.cos(ang) * (L.rBolster * 0.98), L.bolsterY, Math.sin(ang) * (L.rBolster * 0.98));
            animGroup.add(riv);
        }
        rivGeo.dispose();

        // Rear spring-steel pocket clip on -Z for back_34 silhouette richness
        const clipBaseGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.016 * S, 0.0035 * S, 2, 2.4);
        const clipBase = markNamedPart(makeMesh('knife_clip_mount', clipBaseGeo, matCore));
        clipBase.position.set(0, -0.155 * S, -(L.rHandle + 0.004 * S));
        animGroup.add(clipBase);
        clipBaseGeo.dispose();

        const clipArmGeo = makeTaperedTube([
            [0, -0.155 * S, -(L.rHandle + 0.006 * S)],
            [0, -0.145 * S, -(L.rHandle + 0.022 * S)],
            [0, -0.055 * S, -(L.rHandle + 0.020 * S)],
            [0, -0.012 * S, -(L.rHandle + 0.012 * S)],
            [0, 0.004 * S, -(L.rHandle + 0.018 * S)]
        ], [0.0075 * S, 0.0072 * S, 0.0068 * S, 0.0060 * S, 0.0055 * S], 14, 8, {
            profile: 'strap', aspect: 0.32, normalHint: [0, 0, -1]
        });
        animGroup.add(markNamedPart(makeMesh('knife_pocket_clip', clipArmGeo, matTrim)));
        clipArmGeo.dispose();

        // Pommel lanyard loop & short skinned wrist cord (<= 0.16m)
        const loopGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 6, 12);
        const loopMesh = makeMesh('knife_lanyard_ring', loopGeo, matTrim);
        loopMesh.position.set(0, L.pommelBotY - 0.010 * S, 0);
        animGroup.add(loopMesh);
        loopGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBotY - 0.015 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const lanyard = makeSkinnedTube('knife_wrist_lanyard', [
            [0, 0, 0], [0.006 * S, -0.052 * S, -0.008 * S], [0.010 * S, -0.108 * S, -0.014 * S]
        ], [0.009 * S, 0.012 * S, 0.006 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
        }
    } else {
        // Slim stepped shoulder collar when anti-roll kit is disabled
        const slimCollarGeo = makeLatheProfile([
            [0, L.bolsterY - 0.012 * S],
            [L.rKnurl * 1.08, L.bolsterY - 0.012 * S],
            [L.rKnurl * 1.14, L.bolsterY],
            [L.rKnurl * 1.02, L.bolsterY + 0.014 * S],
            [0, L.bolsterY + 0.014 * S]
        ], segLathe);
        animGroup.add(markNamedPart(makeMesh('knife_slim_collar', slimCollarGeo, matTrim)));
        slimCollarGeo.dispose();
    }

    // 6. Precision LED work-ring under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ledRingY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = new THREE.TorusGeometry(L.rCollet * 1.12, 0.0048 * S, 8, 16);
    ledRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('knife_led_work_ring', ledRingGeo, matLed, false));
    ledRingGeo.dispose();

    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 0)));
    for (const [ei, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
        const em = makeMesh(`knife_led_emitter_${ei + 1}`, emitterGeo, matLed, false);
        em.position.set(Math.cos(ang) * (L.rCollet * 1.16), 0.002 * S, Math.sin(ang) * (L.rCollet * 1.16));
        corePivot.add(em);
    }
    emitterGeo.dispose();

    // 7. Knurled compression lock nut & 4-jaw precision collet chuck
    const nutGeo = makeLatheProfile([
        [0, L.nutBotY],
        [L.rCollet * 1.16, L.nutBotY],
        [L.rCollet * 1.24, L.nutBotY + 0.008 * S],
        [L.rCollet * 1.22, L.nutTopY - 0.006 * S],
        [L.rCollet * 1.04, L.nutTopY],
        [0, L.nutTopY]
    ], segLathe);
    animGroup.add(markNamedPart(makeMesh('knife_collet_lock_nut', nutGeo, matKnurl)));
    nutGeo.dispose();

    const lugGeo = makeRoundedBox(0.007 * S, 0.022 * S, 0.008 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`knife_nut_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(Math.cos(a) * (L.rCollet * 1.20), (L.nutBotY + L.nutTopY) * 0.5, Math.sin(a) * (L.rCollet * 1.20));
        lug.rotation.y = -a;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const colletCoreGeo = makeLatheProfile([
        [0, L.nutTopY - 0.008 * S],
        [L.rCollet * 0.88, L.nutTopY - 0.008 * S],
        [L.rCollet * 0.62, L.colletTopY - 0.006 * S],
        [L.rCollet * 0.42, L.colletTopY],
        [0, L.colletTopY]
    ], segLathe);
    animGroup.add(markNamedPart(makeMesh('knife_collet_core', colletCoreGeo, matCore)));
    colletCoreGeo.dispose();

    const jawH = L.colletTopY - L.nutTopY + 0.008 * S;
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, jawH, 0.014 * S, 0.0028 * S, 2, 2.5, 0.62), 0.12);
    for (const [ji, [sx, sz]] of [[1, 1], [-1, 1], [1, -1], [-1, -1]].entries()) {
        const jaw = makeMesh(`knife_collet_jaw_${ji + 1}`, jawGeo, matTrim);
        jaw.position.set(sx * (0.0095 * S), L.nutTopY + jawH * 0.5 - 0.006 * S, sz * (0.0095 * S));
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    // 8. Hero swappable precision craft blade (+Y tip, +Z cutting edge, X spine thickness)
    let bladePts;
    if (bladeStyle === 'no16_scoring') {
        bladePts = [
            [-0.015 * S, 0],
            [0.036 * S, 0],
            [0.036 * S, L.bladeLen * 0.40],
            [0.016 * S, L.bladeLen * 0.54],
            [0.028 * S, L.bladeLen * 0.62],
            [-0.010 * S, L.bladeLen],
            [-0.015 * S, L.bladeLen * 0.94]
        ];
    } else if (bladeStyle === 'no2_chisel') {
        bladePts = [
            [-0.017 * S, 0],
            [0.024 * S, 0],
            [0.036 * S, L.bladeLen * 0.52],
            [0.038 * S, L.bladeLen * 0.92],
            [-0.017 * S, L.bladeLen]
        ];
    } else {
        bladePts = [
            [-0.015 * S, 0],
            [0.034 * S, 0],
            [0.026 * S, L.bladeLen * 0.28],
            [-0.010 * S, L.bladeLen],
            [-0.015 * S, L.bladeLen * 0.95]
        ];
    }
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0038 * S, {
        axis: 'x', cornerRadius: 0.0026 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_hero_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Reinforced spine rib & central blade tang slot detail
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, L.bladeLen * 0.78, 0.009 * S, 0.0024 * S, 2, 2.5), 0.12);
    const spineRib = makeMesh('knife_blade_spine_rib', spineGeo, matCore);
    spineRib.position.set(0, L.bladeBaseY + L.bladeLen * 0.42, -0.014 * S);
    animGroup.add(spineRib);
    spineGeo.dispose();

    const tangSlotGeo = makeRoundedBox(L.bladeThickX * 1.24, L.bladeLen * 0.22, 0.012 * S, 0.0025 * S, 2, 2.4);
    const tangSlot = makeMesh('knife_blade_tang_lock', tangSlotGeo, matCore);
    tangSlot.position.set(0, L.bladeBaseY + 0.036 * S, 0.004 * S);
    animGroup.add(tangSlot);
    tangSlotGeo.dispose();

    const bladeMarkMat = makeCanvasDecal('mat_knife_blade_etch', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3A424E';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(bladeCode, w * 0.5, h * 0.36, w * 0.88);
        ctx2d.fillRect(w * 0.18, h * 0.54, w * 0.64, 8);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('STEEL', w * 0.5, h * 0.74, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('knife_blade_etch_decal', bladeMesh, bladeMarkMat, [0.024 * S, 0.034 * S], {
        face: '+x', offsetUV: [-0.002 * S, -L.bladeLen * 0.16], surfaceOffset: 0.0042 * S, parent: animGroup
    });

    // 9. Sockets & Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, -0.010 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_xacto_craft_knife', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}